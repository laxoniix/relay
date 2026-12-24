const http = require("node:http"),
  { timingSafeEqual } = require("node:crypto");
function listen(get, accept) {
  const server = http.createServer(async (req, res) => {
    const finish = (code) => {
      res.writeHead(code);
      res.end();
    };
    if (
      req.method !== "POST" ||
      req.headers.origin ||
      req.headers.host !== "127.0.0.1:47825" ||
      !req.headers["content-type"]?.startsWith("application/json")
    )
      return finish(403);
    try {
      const r = get(req.url.slice(1));
      if (!r) return finish(404);
      const a = Buffer.from(req.headers.authorization || ""),
        b = Buffer.from("Bearer " + r.key);
      if (a.length !== b.length || !timingSafeEqual(a, b)) return finish(403);
      let parts = [],
        n = 0;
      for await (const chunk of req) {
        n += chunk.length;
        if (n > 20000) return finish(413);
        parts.push(chunk);
      }
      const raw = JSON.parse(Buffer.concat(parts).toString());
      const event = {};
      for (const key of ["title", "name", "body", "link", "key"])
        event[key] =
          typeof raw[key] === "string" ? raw[key].slice(0, 3000) : "";
      if (!event.body && !event.title) return finish(400);
      accept(r.flow, event);
      finish(202);
    } catch {
      finish(400);
    }
  });
  return server;
}
module.exports = { listen };
