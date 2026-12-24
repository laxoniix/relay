const dns = require("node:dns").promises,
  https = require("node:https"),
  ip = require("ipaddr.js");
const { XMLParser } = require("fast-xml-parser");
const { must } = require("./core.cjs");
function publicFeed(url) {
  let u;
  try {
    u = new URL(url);
  } catch {
    throw Error("feedError");
  }
  must(
    u.protocol === "https:" &&
      !u.username &&
      !u.password &&
      !u.port &&
      u.hostname.includes(".") &&
      !ip.isValid(u.hostname),
    "feedError",
  );
  return u;
}
async function load(url, depth = 0) {
  const u = publicFeed(url);
  must(depth < 4, "feedError");
  const addrs = await dns.lookup(u.hostname, { all: true, family: 4 });
  must(
    addrs.length &&
      addrs.every((x) => ip.parse(x.address).range() === "unicast"),
    "feedError",
  );
  const address = addrs[0].address;
  return new Promise((resolve, reject) => {
    const fail = () => reject(Error("feedError"));
    const req = https.get(
      u,
      {
        agent: false,
        family: 4,
        lookup: (_name, _opts, cb) => cb(null, address, 4),
        signal: AbortSignal.timeout(12000),
        headers: { "User-Agent": "TeleforgeDesktop/0.2" },
      },
      (res) => {
        if (
          [301, 302, 307, 308].includes(res.statusCode) &&
          res.headers.location
        ) {
          res.destroy();
          try {
            resolve(load(new URL(res.headers.location, u).href, depth + 1));
          } catch {
            fail();
          }
          return;
        }
        if (res.statusCode !== 200) {
          res.destroy();
          fail();
          return;
        }
        let length = 0,
          chunks = [];
        res.on("data", (c) => {
          length += c.length;
          if (length > 2000000) {
            res.destroy();
            fail();
          } else chunks.push(c);
        });
        res.on("error", fail);
        res.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
      },
    );
    req.on("error", fail);
  });
}
function parseFeed(xml) {
  must(!/<!DOCTYPE|<!ENTITY/i.test(xml), "feedError");
  const data = new XMLParser({
    ignoreAttributes: false,
    removeNSPrefix: true,
    parseTagValue: false,
    processEntities: false,
    maxNestedTags: 60,
  }).parse(xml);
  const entries = data.rss?.channel?.item || data.feed?.entry || data.RDF?.item;
  must(entries, "feedError");
  const plain = (v) =>
    String(v?.["#text"] ?? (typeof v === "string" ? v : ""))
      .replace(/<[^>]*>/g, " ")
      .replace(/&#(x[0-9a-f]+|[0-9]+);/gi, (raw, n) => {
        const point =
          n[0].toLowerCase() === "x" ? parseInt(n.slice(1), 16) : Number(n);
        return Number.isInteger(point) && point >= 32 && point <= 0x10ffff
          ? String.fromCodePoint(point)
          : raw;
      })
      .replaceAll("&quot;", '"')
      .replaceAll("&apos;", "'")
      .replaceAll("&amp;", "&")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 3000);
  return [entries]
    .flat()
    .slice(0, 40)
    .map((i) => {
      const a = Array.isArray(i.link) ? i.link[0] : i.link,
        link = plain(a?.["@_href"] || a);
      return {
        title: plain(i.title),
        body: plain(i.description || i.summary || i.content),
        link: /^https?:\/\//i.test(link) ? link : "",
        key: plain(i.guid || i.id) || link || plain(i.title),
      };
    })
    .filter((x) => x.title && x.key);
}
module.exports = {
  publicFeed,
  parseFeed,
  readFeed: async (url) => parseFeed(await load(url)),
};
