// Shared by the sandboxed builder and the workflow validator.
const feedCatalog = [
  ["OpenAI", "https://openai.com/news/rss.xml", "ai"],
  ["Google AI", "https://blog.google/technology/ai/rss/", "ai"],
  [
    "TechCrunch AI",
    "https://techcrunch.com/category/artificial-intelligence/feed/",
    "ai",
  ],
  [
    "MIT News · AI",
    "https://news.mit.edu/rss/topic/artificial-intelligence2",
    "ai",
  ],
  ["Hugging Face", "https://huggingface.co/blog/feed.xml", "ai"],
  [
    "The Verge · AI",
    "https://www.theverge.com/rss/ai-artificial-intelligence/index.xml",
    "ai",
  ],
  [
    "BBC Technology",
    "https://feeds.bbci.co.uk/news/technology/rss.xml",
    "tech",
  ],
  ["BBC World", "https://feeds.bbci.co.uk/news/world/rss.xml", "world"],
];
function suggestions(prompt) {
  const q = prompt.toLowerCase();
  const named = feedCatalog.filter(([name]) =>
    q.includes(name.split(" · ")[0].toLowerCase().replace(/ ai$/, "")),
  );
  if (named.length) return named;
  if (
    /\b(ai|llms?|artificial intelligence)\b|yapay zek[aâ]|سۈنئىي ئەقىل/i.test(q)
  )
    return feedCatalog.slice(0, 3);
  if (/tech|teknoloji|تېخنىكا/.test(q)) return [feedCatalog[6]];
  if (/world news|dünya haber|دۇنيا خەۋەر/.test(q)) return [feedCatalog[7]];
  return [];
}
if (typeof module !== "undefined")
  module.exports = { feedCatalog, suggestions };
