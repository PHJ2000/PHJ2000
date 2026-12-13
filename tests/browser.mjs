import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { chromium, firefox, webkit } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import { catalog, root } from "../gallery/catalog.mjs";
import { htmlURL, repoURL, searchIndex, matches } from "../gallery/engine.mjs";

const data = catalog();
const engine = process.env.ENGINE || "chromium";
const launcher = [chromium, firefox, webkit].find((b) => b.name() === engine);
if (!launcher) throw Error("ENGINE must be chromium, firefox or webkit");
const browser = await launcher.launch({
  channel: engine === "chromium" ? process.env.PLAYWRIGHT_CHANNEL : undefined,
});
const link = (file) => pathToFileURL(resolve(root, file)).href;
const file = process.env.PROJECTS_FILE || "Projects.html";
const home = link(file);
const local = file.endsWith("local.html") || process.env.LOCAL === "1";
const viewport = (width) => ({ width, height: width >= 900 ? 930 : 844 });
const count = (p) => p.locator("#projects article:visible").count();
const download = async (p, selector) => {
  const [file] = await Promise.all([
    p.waitForEvent("download"),
    p.click(selector),
  ]);
  return readFile(await file.path(), "utf-8");
};
const title = (p) => p.innerText("#detailTitle");
const errors = [];
const pageFor = async (width, settings = {}) => {
  const ctx = await browser.newContext({
    viewport: viewport(width),
    locale: "ko-KR",
    reducedMotion: "reduce",
    ...settings,
  });
  const p = await ctx.newPage();
  p.setDefaultTimeout(9000);
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 180));
  });
  p.on("request", (req) => {
    if (/^https?:/i.test(req.url()))
      errors.push("Unexpected network request " + req.url());
  });
  return p;
};
async function fit(p) {
  const sizes = await p.evaluate(() =>
    [
      document.documentElement,
      document.querySelector("dialog[open]"),
      document.querySelector("#body"),
    ]
      .filter(Boolean)
      .map((el) => [el.id, el.scrollWidth - el.clientWidth]),
  );

  assert.ok(
    sizes.every(([, n]) => n <= 1),
    JSON.stringify(sizes),
  );
}
async function accessibility(page, state) {
  if (engine !== "chromium" || process.env.QUICK) return;
  const check = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  const found = check.violations.map((v) => [
    v.id,
    v.nodes.slice(0, 4).map((n) => n.target),
  ]);
  assert.deepEqual(found, [], state + " " + JSON.stringify(found));
}
async function exercise(width) {
  const p = await pageFor(width);
  try {
    await p.goto(home);
    await p.waitForSelector("html.ready");
    const axe = [320, 1376].includes(width);
    assert.equal(await count(p), 42);
    await fit(p);
    if (axe) await accessibility(p, "cards");
    await p.keyboard.press("/");
    assert.equal(await p.evaluate(() => document.activeElement.id), "query");
    await p.fill("#query", "ㅎㄱㄹ");
    assert.equal(await count(p), 1);
    await p.click("#p-Random-Receipy .open");
    assert.equal(await title(p), "한그릇");
    assert.equal(
      await p.getAttribute(".links .primary", "href"),
      local
        ? "apps/hangeureut.html"
        : htmlURL(data.projects.find((p) => p.repo === "Random-Receipy")),
    );
    await p.click(".hash summary");
    await fit(p);
    if (axe) await accessibility(p, "detail");
    await p.click(".enlarge");
    assert.ok(await p.locator("#detail.zoom").isVisible());
    if (width < 800)
      assert.ok(
        await p
          .locator(".viewport")
          .evaluate((el) => el.scrollWidth > el.clientWidth),
      );
    await p.click(".enlarge img", { position: { x: 10, y: 20 } });
    await p.click("dialog .pick");
    await p.keyboard.press("Escape");
    assert.equal(await p.locator("dialog").isVisible(), false);
    assert.ok(
      await p
        .locator("#p-Random-Receipy .open")
        .evaluate((el) => document.activeElement === el),
    );
    await p.click("#reset");
    await p.selectOption("#tag", "Git");
    assert.equal(await count(p), 2);
    if (width > 700) await p.click('.topics [data-area="learn"]');
    else await p.selectOption("#area", "learn");
    await p.selectOption("#mode", "file");
    await p.click("#p-learnGit1 .pick");
    await p.click("#p-learnGit2 .pick");
    await p.click("#language");
    await p.selectOption("#sort", "name");
    await p.click("#list");
    assert.equal(await p.getAttribute("html", "lang"), "en");
    assert.match(await p.getAttribute("#pdf", "href"), /portfolio-en\.pdf$/);
    await fit(p);
    if (axe) await accessibility(p, "list");
    await p.click("#compare");
    assert.equal(await title(p), "Compare projects");
    assert.equal(await p.locator(".comparison article").count(), 3);
    await fit(p);
    if (axe) await accessibility(p, "compare");
    const marked = await download(p, ".comparison-actions .primary");
    assert.match(marked, /Hangeureut/);
    assert.match(marked, /Galpi/);
    assert.match(marked, /Itgi/);
    assert.doesNotMatch(marked, /file:|\/home\/|localhost|Civic Atlas/);
    await p.reload();
    await p.waitForSelector("dialog[open]");
    assert.equal(await p.locator(".comparison article").count(), 3);
    await p.click("#exit");
    assert.equal(await count(p), 2);
    await p.fill("#query", "unmatched result");
    assert.equal(await count(p), 0);
    assert.ok(await p.isDisabled("#save"));
    await fit(p);
    if (axe) await accessibility(p, "empty");
    await p.click("#again");
    assert.equal(await count(p), 42);
    assert.ok(await p.isDisabled("#p-civic-atlas .pick"));
    await p.locator(".choice").first().click();
    assert.ok(await p.isEnabled("#p-civic-atlas .pick"));
    await p.click("#clear");
    assert.ok(await p.isHidden("#shelf"));
    await p.click("#files");
    assert.equal(await count(p), 15);
    const md = await download(p, "#save");
    assert.equal((md.match(/SHA-256/g) || []).length, 15);
    assert.doesNotMatch(md, /\/home\/|file:\/\//);
    await p.click("#files");
    assert.equal(await count(p), 42);
    assert.deepEqual(errors, []);
    console.log(engine, width, "search, select, compare, download, restore OK");
  } finally {
    await p.context().close();
  }
}
async function allLinks() {
  const p = await pageFor(1210);
  try {
    await p.addInitScript(() => {
      for (const prop of ["localStorage", "indexedDB", "sessionStorage"])
        Object.defineProperty(window, prop, {
          get() {
            throw Error("blocked");
          },
        });
    });
    await p.goto(home + "#q=%3Cimg%3E&project=../no&pick=oops");
    await p.waitForSelector("html.ready");
    assert.equal(await count(p), 0);
    assert.ok(await p.isHidden("#shelf"));
    await p.click("#again");
    await p.evaluate(async () => {
      await Promise.all(
        [...document.images].map((i) => {
          i.loading = "eager";
          return i.decode();
        }),
      );
    });
    for (const q of [
      "c#",
      "Web Audio",
      "ㄱㅍ",
      "git",
      "java spring",
      "SRT",
      "소리",
      "csv",
      "충돌",
      "Python",
      "Å",
      "PCCP",
      "queue",
      "문제",
      "SQL",
    ]) {
      await p.fill("#query", q);
      const ids = await p
        .locator("article.card:visible")
        .evaluateAll((list) => list.map((el) => el.dataset.project));
      assert.deepEqual(
        ids,
        matches(searchIndex(data.projects, data.areas, data.modes), { q }).map(
          (r) => r.repo,
        ),
      );
    }
    await p.click("#reset");
    for (const item of data.projects) {
      const sel = "#p-" + item.repo.replaceAll(".", "\\.");
      assert.equal(await p.getAttribute(sel + " .open", "href"), repoURL(item));
      assert.equal(
        await p.locator(sel + " img").evaluate((i) => i.naturalWidth),
        item.preview.width,
      );
      await p.click(sel + " .open");
      assert.equal(await title(p), item.name[0]);
      assert.ok((await p.innerText("#body")).includes(item.limits[0]));
      const links = await p
        .locator(".links a")
        .evaluateAll((a) => a.map((el) => el.getAttribute("href")));
      assert.ok(links.includes(repoURL(item)));
      if (item.html)
        assert.ok(
          links.includes(local ? "apps/" + item.html.filename : htmlURL(item)),
        );
      await p.keyboard.press("Escape");
    }
    await p.goto(home + "#lang=en&project=learnGit2");
    await p.waitForFunction(
      () => document.getElementById("detailTitle").textContent === "Itgi",
    );
    await p.goBack();
    await p.waitForSelector("dialog", { state: "hidden" });
    await p.goForward();
    await p.waitForSelector("dialog[open]");
    await p.evaluate(() => window.dispatchEvent(new Event("beforeprint")));
    assert.equal(await p.locator("#paper article").count(), 1);
    await p.evaluate(() => window.dispatchEvent(new Event("afterprint")));
    assert.deepEqual(errors, []);
    console.log(
      engine,
      "42 images, 42 details, links, history, blocked storage OK",
    );
  } finally {
    await p.context().close();
  }
}
async function noJS() {
  for (const filename of ["index.html", "en.html", file]) {
    const p = await pageFor(390, { javaScriptEnabled: false });
    try {
      await p.goto(link(filename));
      assert.equal(await count(p), 42);
      assert.equal(await p.locator(".fallback:visible").count(), 42);
      assert.equal(await p.locator(".fallback a").count(), 15);
      assert.ok(await p.locator(".controls").isHidden());
      assert.match(
        await p.innerText("h1"),
        filename === "en.html" ? /Projects/ : /개인 프로젝트/,
      );
      await fit(p);
      assert.deepEqual(errors, []);
    } finally {
      await p.context().close();
    }
  }
  console.log(engine, "static KO, EN and standalone with scripting off OK");
}
try {
  for (const width of process.env.QUICK
    ? [390, 1376]
    : [390, 320, 525, 526, 701, 800, 1024, 1376, 1920])
    await exercise(width);
  await allLinks();
  await noJS();
} finally {
  await browser.close();
}
