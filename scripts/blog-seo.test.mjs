import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { blogMetadata, blogPath, isoDate, jsonLD, renderHead, sitemap } from "../src/seo/blog-seo.js";
import { prerenderBlog } from "./prerender-blog.mjs";
import { ANDROID_DOWNLOAD_URL, IOS_DOWNLOAD_URL, dueOrDieFaqs, dueOrDieMetadata } from "../src/pages/dueOrDieContent.js";

const post = {
  meta: {
    title: "Screen Time shields and timers", seoTitle: "iOS Screen Time API troubleshooting",
    slug: "ios-screen-time-timed-access", desc: "Real authorization and timer fixes.",
    date: "2026-11-12", modified: "2026-11-12", tag: "Projects",
    socialImage: "/social/ios-screen-time-timed-access.png",
    socialImageAlt: "Screen Time troubleshooting", socialImageWidth: 1200, socialImageHeight: 630,
  },
};

test("canonical URLs and schema use the visible article, real dates, author, and image", () => {
  const metadata = blogMetadata(post);
  assert.equal(metadata.url, "https://www.marcustaylor.org/blog/ios-screen-time-timed-access");
  assert.equal(metadata.title, post.meta.seoTitle);
  const article = metadata.structuredData["@graph"][0];
  assert.equal(article.headline, post.meta.title);
  assert.equal(article.author.name, "Marcus Taylor");
  assert.equal(article.datePublished, "2026-11-12");
  assert.equal(article.dateModified, "2026-11-12");
  assert.equal(article.image[0], "https://www.marcustaylor.org/social/ios-screen-time-timed-access.png");
  const html = renderHead(metadata);
  assert.equal((html.match(/rel="canonical"/g) ?? []).length, 1);
  assert.match(html, /name="robots" content="index, follow, max-image-preview:large"/);
  assert.match(html, /name="twitter:card" content="summary_large_image"/);
  assert.equal((html.match(/type="application\/ld\+json"/g) ?? []).length, 1);
});

test("untrusted text cannot break out of metadata or JSON-LD", () => {
  const malicious = structuredClone(post);
  malicious.meta.title = '</script><script>alert("x")</script>';
  malicious.meta.seoTitle = 'An "article" <script>';
  const head = renderHead(blogMetadata(malicious));
  assert.match(head, /&quot;article&quot; &lt;script&gt;/);
  assert.equal((head.match(/<script\b/g) ?? []).length, 1);
  assert.equal(JSON.parse(jsonLD({ text: malicious.meta.title })).text, malicious.meta.title);
  assert.throws(() => blogPath("../private"));
  assert.throws(() => blogPath("article?utm_source=spam"));
});

test("legacy dates normalize without timezone drift and invalid dates are omitted", () => {
  assert.equal(isoDate("8/26/2025"), "2025-08-26");
  assert.equal(isoDate("2026-11-12"), "2026-11-12");
  assert.equal(isoDate("2/30/2026"), undefined);
  assert.equal(isoDate("not a date"), undefined);
  const older = structuredClone(post);
  delete older.meta.modified;
  assert.equal("dateModified" in blogMetadata(older).structuredData["@graph"][0], false);
});

test("sitemap and index schema discover posts without exposing private or API routes", () => {
  const xml = sitemap([post]);
  assert.match(xml, /<loc>https:\/\/www\.marcustaylor\.org\/blog\/ios-screen-time-timed-access<\/loc>/);
  assert.match(xml, /<lastmod>2026-11-12<\/lastmod>/);
  assert.doesNotMatch(xml, /\/bookclub\/v\/|\/oauth\/|\/api\//);
  const index = blogMetadata(undefined, [post]).structuredData["@graph"][0];
  assert.equal(index.mainEntity.itemListElement[0].url, blogMetadata(post).url);
});

test("production components export crawlable blog HTML and internal links without client JavaScript", { timeout: 60000 }, async () => {
  const directory = await mkdtemp(path.join(tmpdir(), "blog-seo-test-"));
  try {
    const paths = await prerenderBlog({
      outputDirectory: directory,
      template: '<!doctype html><html lang="en"><head><title>mingus</title></head><body><div id="root"></div></body></html>',
    });
    assert(paths.includes("/blog/ios-screen-time-timed-access"));
    const article = await readFile(path.join(directory, "blog/ios-screen-time-timed-access/index.html"), "utf8");
    assert.match(article, /data-prerendered="true"/);
    assert.match(article, /<h1[^>]*>[^<]*Debugging iOS Screen Time/);
    assert.match(article, /grant_ineligible/);
    assert.match(article, /App Group storage/);
    assert.doesNotMatch(article, /Local review draft|noindex|source-sha256/);
    assert.equal((article.match(/rel="canonical"/g) ?? []).length, 1);
    assert.equal((article.match(/<h1\b/g) ?? []).length, 1);
    assert.match(article, /<main\b/);
    assert(paths.includes("/blog/pressure-wash-world"));
    const pressureWashWorld = await readFile(path.join(directory, "blog/pressure-wash-world/index.html"), "utf8");
    assert.match(pressureWashWorld, /<h1[^>]*>Pressure Wash World:/);
    assert.equal((pressureWashWorld.match(/<h1\b/g) ?? []).length, 1);
    assert.match(pressureWashWorld, /rel="canonical" href="https:\/\/www\.marcustaylor\.org\/blog\/pressure-wash-world"/);
    assert.match(pressureWashWorld, /property="og:image" content="https:\/\/www\.marcustaylor\.org\/social\/pressure-wash-world\.png"/);
    assert.match(pressureWashWorld, /href="https:\/\/www\.pressurewashworld\.com\/manuals" target="_blank" rel="noopener noreferrer"/);
    assert.match(pressureWashWorld, /href="https:\/\/www\.pressurewashworld\.com\/find-providers" target="_blank" rel="noopener noreferrer"/);
    const pressureWashWorldSchema = JSON.parse(pressureWashWorld.match(/<script[^>]*type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    assert.equal(pressureWashWorldSchema["@graph"][0]["@type"], "BlogPosting");
    assert.equal(pressureWashWorldSchema["@graph"][0].datePublished, "2026-12-14");
    const schema = article.match(/<script[^>]*type="application\/ld\+json">([\s\S]*?)<\/script>/);
    assert.equal(JSON.parse(schema[1])["@graph"][0]["@type"], "BlogPosting");
    const landing = await readFile(path.join(directory, "DueOrDie/index.html"), "utf8");
    assert(paths.includes("/DueOrDie"));
    assert.match(landing, /data-prerendered="true"/);
    assert.match(landing, /<noscript><img[^>]*src="https:\/\/www\.facebook\.com\/tr\?id=2950766205294010&ev=PageView&noscript=1"[^>]*><\/noscript>/);
    assert.doesNotMatch(article, /facebook\.com\/tr\?|fbevents\.js/);
    assert.match(landing, /Miss a deadline/);
    assert.match(landing, /Automatic punishment is optional/);
    assert.match(landing, /Download for Android/);
    assert.doesNotMatch(landing, /[Cc]oming soon|Google placeholder/);
    assert.equal((landing.match(/<h1\b/g) ?? []).length, 1);
    assert.equal((landing.match(/rel="canonical"/g) ?? []).length, 1);
    assert.match(landing, /rel="canonical" href="https:\/\/www\.marcustaylor\.org\/DueOrDie"/);
    assert.match(landing, /property="og:site_name" content="Due or Die"/);
    assert.match(landing, /name="apple-itunes-app" content="app-id=6792173694"/);
    assert(landing.includes(`href="${IOS_DOWNLOAD_URL}"`));
    assert(landing.includes(`href="${ANDROID_DOWNLOAD_URL}"`));
    const landingSchema = JSON.parse(landing.match(/<script[^>]*type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    const app = landingSchema["@graph"].find((entity) => entity["@type"] === "MobileApplication");
    assert.deepEqual(app.operatingSystem, ["iOS", "Android"]);
    assert.deepEqual(app.downloadUrl, [IOS_DOWNLOAD_URL, ANDROID_DOWNLOAD_URL]);
    const accountability = await readFile(path.join(directory, "blog/mean-to-do-app-blocker-punishments/index.html"), "utf8");
    assert(accountability.includes(`href="${ANDROID_DOWNLOAD_URL}"`));
    assert.doesNotMatch(accountability, /Android is coming soon/);
    const faq = landingSchema["@graph"].find((entity) => entity["@type"] === "FAQPage");
    assert.equal(faq.mainEntity.length, dueOrDieFaqs.length);
    for (const { question, answer } of dueOrDieFaqs) {
      assert(landing.includes(question));
      assert(landing.includes(answer.replaceAll("'", "&#x27;")));
    }
    const deployment = JSON.parse(await readFile(new URL("../vercel.json", import.meta.url), "utf8"));
    assert.equal(deployment.rewrites.find(({ source }) => source === "/DueOrDie").destination, "/DueOrDie/index.html");
    assert.equal(deployment.rewrites.find(({ source }) => source === "/dueordie").destination, "/DueOrDie/index.html");
    const index = await readFile(path.join(directory, "blog/index.html"), "utf8");
    assert.match(index, /href="\/blog\/ios-screen-time-timed-access"/);
    assert.match(index, /href="\/blog\/pressure-wash-world"/);
    const related = await readFile(path.join(directory, "blog/grocery-battle/index.html"), "utf8");
    const relatedSection = related.match(/<aside\b[^>]*aria-label="Related posts"[^>]*>([\s\S]*?)<\/aside>/);
    assert(relatedSection, "the article includes crawlable related posts");
    const relatedPaths = [...relatedSection[1].matchAll(/<a\b[^>]*href="([^"]+)"/g)].map((match) => match[1]);
    assert.equal(relatedPaths.length, 3);
    assert.equal(new Set(relatedPaths).size, relatedPaths.length);
    for (const relatedPath of relatedPaths) {
      assert(paths.includes(relatedPath), `related article ${relatedPath} has a prerendered page`);
      assert.notEqual(relatedPath, "/blog/grocery-battle");
    }
    const xml = await readFile(path.join(directory, "sitemap.xml"), "utf8");
    assert.match(xml, /ios-screen-time-timed-access/);
    assert.match(xml, /<loc>https:\/\/www\.marcustaylor\.org\/blog\/pressure-wash-world<\/loc>/);
    assert.match(xml, /<loc>https:\/\/www\.marcustaylor\.org\/DueOrDie<\/loc>/);
    assert.equal((xml.match(/<loc>/g) ?? []).length, paths.length + 7);
  } finally {
    assert(directory.startsWith(path.join(tmpdir(), "blog-seo-test-")));
    await rm(directory, { recursive: true, force: true });
  }
});

test("Due or Die social artwork matches the metadata dimensions", async () => {
  const image = await readFile(new URL("../public/due-or-die/social-preview.png", import.meta.url));
  assert.equal(image.subarray(1, 4).toString(), "PNG");
  assert.equal(image.readUInt32BE(16), dueOrDieMetadata.imageWidth);
  assert.equal(image.readUInt32BE(20), dueOrDieMetadata.imageHeight);
});

test("social preview asset matches its published dimensions", async () => {
  const image = await readFile(new URL("../public/social/ios-screen-time-timed-access.png", import.meta.url));
  assert.equal(image.subarray(1, 4).toString(), "PNG");
  assert.equal(image.readUInt32BE(16), 1200);
  assert.equal(image.readUInt32BE(20), 630);
});

test("Pressure Wash World social preview matches its published dimensions", async () => {
  const image = await readFile(new URL("../public/social/pressure-wash-world.png", import.meta.url));
  assert.equal(image.subarray(1, 4).toString(), "PNG");
  assert.equal(image.readUInt32BE(16), 1200);
  assert.equal(image.readUInt32BE(20), 630);
});
