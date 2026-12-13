import { createHash } from "node:crypto";
import { picture, read, text } from "./catalog.mjs";
import { htmlURL, repoURL, sizeLabel } from "./engine.mjs";
import { pdfURL } from "./profile.mjs";

const esc = (v) =>
  String(v)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
const base = (type, buf) =>
  "data:" + type + ";base64," + buf.toString("base64");
const json = (v) =>
  JSON.stringify(v)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
const hash = (s) =>
  "'sha256-" + createHash("sha256").update(s).digest("base64") + "'";
const icons = {
  arrow: "M5 19 19 5M5 5h14v14",
  enter: "M4 12h16m-7-7 7 7-7 7",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  list: "M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5",
  chevron: "m6 9 6 6 6-6",
  plus: "M5 12h14M12 5v14",
  tick: "m4 12 5 5 11-11",
  close: "M6 6l12 12M6 18 18 6",
  search: "M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0ZM16 16l5.5 5.5",
  html: "M4 3.5h16a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-15a1 1 0 0 1 1-1ZM3 8h18M6 6h.2m2.6 0H9M10 12l-2.5 2.5L10 17m4-5 2.5 2.5L14 17",
  reset: "M3 4v6h6M3.5 10a8.5 8.5 0 1 1 2 8",
  file: "M3 15v5h18v-5M12 3v13m-5-5 5 5 5-5",
  expand: "M4 10V4h6M20 10V4h-6M4 14v6h6m4 0h6v-6",
  print: "M6 9V3h12v6m0 8h3V9H3v8h3m0-3h12v7H6zM17 11.5h.5",
  compare: "M3 4h7v16H3zM14 4h7v16h-7z",
  up: "M12 20V4m-7 7 7-7 7 7",
};
const icon = (k) =>
  `<svg class="icon ${k}" aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[k]}"/></svg>`;
const external = 'target="_blank" rel="noopener noreferrer"';
export function page(
  data,
  { embedded = false, lang = "ko", local = false } = {},
) {
  const n = lang === "en" ? 1 : 0;
  const pick = (ko, en) => [ko, en][n];
  const t = (ko, en) =>
    ko === en
      ? esc(ko)
      : `<span lang="ko">${esc(ko)}</span><span lang="en">${esc(en)}</span>`;
  const label = (ko, en) =>
    `aria-label="${esc(pick(ko, en))}" data-label-ko="${esc(ko)}" data-label-en="${esc(en)}"`;
  const tags = [...new Set(data.projects.flatMap((p) => p.tags))].sort(
    (a, b) => (a.toLowerCase() < b.toLowerCase() ? -1 : 1),
  );
  const count = data.projects.length;
  const files = data.projects.filter((p) => p.html).length;
  const asset = (file) =>
    embedded ? base("image/svg+xml", read("assets/" + file)) : "assets/" + file;
  const image = (p) =>
    embedded ? base("image/png", picture(p)) : "previews/" + p.repo + ".png";
  const option = (v, ko, en) =>
    `<option value="${esc(v)}" data-ko="${esc(ko)}" data-en="${esc(en)}">${esc(pick(ko, en))}</option>`;
  const select = (key, ko, en, options) =>
    `<label class="select ${key}"><span class="sr">${t(ko, en)}</span><select id="${key}">${options}</select>${icon("chevron")}</label>`;
  const selectItems = (items, ko, en) =>
    [
      option("", ko, en),
      ...Object.entries(items).map(([k, v]) => option(k, ...v)),
    ].join("");
  const card = (
    p,
  ) => `<article class="card" id="p-${p.repo}" data-project="${p.repo}" data-area="${p.area}">
  <div class="shot"><img width="${p.preview.width}" height="${p.preview.height}" alt="" decoding="async" loading="${data.projects.indexOf(p) < 3 ? "eager" : "lazy"}" src="${image(p)}">${p.repo === "civic-atlas" ? '<a class="credit" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© OpenStreetMap contributors</a>' : ""}</div>
  <div class="description">
    <div class="meta"><span>${t(...data.areas[p.area])}</span><span class="mode">${p.html ? icon("html") : ""}${t(...data.modes[p.mode])}</span></div>
    <h2><a class="open" href="${repoURL(p)}" ${external}>${t(...p.name)}${icon("arrow")}</a></h2>
    <p>${t(...p.intro)}</p>
    <div class="bottom"><div class="tags">${p.tags
      .slice(0, 3)
      .map((k) => "<span>" + esc(k) + "</span>")
      .join("")}</div>
    <button type="button" class="pick js" data-pick="${p.repo}" aria-pressed="false" ${label(p.name[0] + " 비교", p.name[1] + " compare")}>${icon("plus")}${icon("tick")}${t("비교", "Compare")}</button></div>
    <p class="fallback">${t(...p.start)} ${t(...p.limits)}${p.html ? ` <a href="${local ? "apps/" + p.html.filename : htmlURL(p)}" ${external}>${p.html.filename} · ${sizeLabel(p.html.size)}</a>` : ""}</p>
  </div>
 </article>`;
  const css = [text("assets/type.css"), text("assets/style.css")]
    .join("\n")
    .replace(/\r\n/g, "\n");
  const script = (
    text("gallery/engine.mjs") +
    "\n" +
    text("gallery/client.js")
  ).replace(/\r\n/g, "\n");
  if (/<\/script/i.test(script) || /<\/style/i.test(css))
    throw Error("Unexpected script or style terminator");
  const policy = `default-src 'none'; base-uri 'none'; form-action 'none'; img-src 'self' file: data:; font-src data:; style-src ${hash(css)}; script-src ${hash(script)}`;
  const folderLang = embedded
    ? "https://github.com/PHJ2000/PHJ2000/blob/product/ready-20261212/PROJECTS.en.md"
    : lang === "en"
      ? "index.html"
      : "en.html";
  const enPDF = pdfURL(data, true),
    koPDF = pdfURL(data, false);
  return `<!doctype html>
<html lang="${lang}" data-default="${lang}" data-local="${Number(local)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="referrer" content="no-referrer">
<meta http-equiv="Content-Security-Policy" content="${policy}">
<title>${pick("개인 프로젝트", "Projects")} · PHJ2000</title>
<meta name="theme-color" content="#fafbf8">
<meta name="description" content="${pick("박재홍의 개인 프로젝트를 화면과 사용 예로 살펴봅니다.", "Explore PHJ2000 projects by task, screenshot or technology.")}">
<link rel="icon" href="${asset("mark.svg")}">
<style>${css}</style>
</head>
<body id="top">
<a class="skip" href="#projects">${t("목록으로 건너뛰기", "Skip to projects")}</a>
<header><div class="wrap mast">
 <a class="brand" href="#top"><img width="34" height="34" alt="" src="${asset("mark.svg")}">PHJ2000</a>
 <span class="byline">${t("박재홍", "박재홍")} <span>·</span> Backend Engineer</span>
 <nav ${label("프로필", "Profile")}>
  <a id="pdf" ${label("포트폴리오 PDF", "Portfolio PDF")} data-ko="${koPDF}" data-en="${enPDF}" href="${n ? enPDF : koPDF}" ${external}><span class="pdf-name">${t("포트폴리오", "Portfolio")}</span> PDF ${icon("arrow")}</a>
  <a href="https://github.com/PHJ2000" ${external}>GitHub ${icon("arrow")}</a>
  <a id="language" href="${folderLang}" ${label("EN · English", "한국어")}>${t("EN", "한국어")}</a>
 </nav>
</div></header>
<main class="wrap">
 <div class="intro">
  <section>
   <h1>${t("개인 프로젝트", "Projects")} <span>${count}</span></h1>
   <p>${t("프로젝트 화면을 누르면 사용 예와 시작 방법을 볼 수 있습니다.", "Open a project for a closer look at its workflow and setup.")}</p>
   <button class="js featured" id="files" aria-pressed="false">${icon("html")}${t("설치 없이 쓰는 도구 " + files + "개", "Single-file apps · " + files)}${icon("enter")}</button>
  </section>
  <img src="${asset("folder.svg")}" width="300" height="190" alt="">
 </div>
 <div class="js controls" id="controls">
   <div class="topics" role="group" ${label("분야", "Category")}>${Object.entries(
     { "": ["전체", "All"], ...data.areas },
   )
     .map(
       ([k, title]) =>
         `<button data-area="${k}" aria-pressed="${!k}">${t(...title)}</button>`,
     )
     .join("")}</div>
   <div class="filters">
    <div class="query">${icon("search")}<input id="query" maxlength="96" type="search" autocomplete="off" spellcheck="false" ${label("프로젝트 검색", "Search projects")} data-ko="이름·기능·기술 검색" data-en="Search projects" placeholder="${pick("이름·기능·기술 검색", "Search projects")}"><kbd aria-hidden="true">/</kbd></div>
    ${select("area", "분야", "Category", selectItems(data.areas, "모든 분야", "All categories"))}
    ${select("mode", "실행 방식", "Run mode", selectItems(data.modes, "모든 실행 방식", "All run modes"))}
    ${select("tag", "기술", "Technology", option("", "모든 기술", "All tech") + tags.map((k) => option(k, k, k)).join(""))}
    ${select("sort", "순서", "Sort", option("", "추천순", "Curated") + option("name", "이름순", "Name"))}
    <div class="views">
      <button id="grid" aria-pressed="true" ${label("카드 보기", "Grid view")}>${icon("grid")}</button>
      <button id="list" aria-pressed="false" ${label("목록 보기", "List view")}>${icon("list")}</button>
    </div>
   </div>
 </div>
 <div class="results">
  <span id="count" role="status" aria-live="polite">${t("전체 " + count + "개", count + " projects")}</span>
  <button id="reset" hidden>${icon("reset")}${t("조건 초기화", "Reset")}</button>
  <div class="actions js"><button id="save">${icon("file")}${t("목록 저장", "Save list")}</button><button id="print">${icon("print")}${t("인쇄", "Print")}</button></div>
 </div>
 <noscript><p>${t("검색과 비교에는 JavaScript가 필요합니다. 제목을 누르면 저장소가 열립니다.", "Search and comparison need JavaScript. Follow any title to see the repository.")}</p></noscript>
 <section id="projects" tabindex="-1" ${label("프로젝트 목록", "Project list")}>${data.projects.map(card).join("\n")}</section>
 <div id="empty" hidden><h2>${t("조건에 맞는 프로젝트가 없습니다", "No projects match these filters")}</h2><button class="primary" id="again">${t("전체 보기", "View all projects")}</button></div>
 <p class="notice">${t("개발 브랜치에서 확인한 버전입니다. 실행 환경과 자료 이용 조건은 저장소 안내를 확인하세요.", "These are development snapshots. Each repository covers setup and usage conditions.")}</p>
</main>
<footer class="wrap">
 <span>PHJ2000 · ${data.asOf}</span>
 <details><summary>${t("출처와 글꼴", "Sources and font")}</summary>
 <p>${t("화면은 각 프로젝트를 예제로 실행한 모습입니다. 이 목록은 검색어와 선택한 프로젝트를 현재 주소의 # 뒤에만 보관합니다.", "Screens show the projects with sample data. Queries and selections live in this page’s URL fragment.")}</p>
 <p>PHJ Type · <a href="https://github.com/orioncactus/pretendard/tree/v1.3.9" ${external}>Pretendard 1.3.9</a> · SIL OFL 1.1</p>
 <pre>${esc(text("assets/OFL.txt"))}</pre></details>
 <a id="back" href="#top">${t("맨 위로", "Back to top")}${icon("up")}</a>
</footer>
<aside id="shelf" hidden ${label("비교 목록", "Comparison list")}>
 <div class="wrap"><div id="chosen"></div>
 <button id="clear">${t("비우기", "Clear")}</button>
 <button id="compare" aria-haspopup="dialog">${icon("compare")}${t("비교하기", "Compare")} <span id="number"></span></button></div>
</aside>
<dialog id="detail" aria-labelledby="detailTitle">
 <div class="bar"><h2 id="detailTitle"></h2>
 <button id="printDetails" ${label("상세 인쇄", "Print details")}>${icon("print")}</button>
 <button id="exit" autofocus ${label("닫기", "Close")}>${icon("close")}</button></div>
 <div id="body"></div>
</dialog>
<div id="paper" aria-hidden="true"></div>
<div id="status" role="status" class="sr"></div>
<div id="icons" hidden>${Object.keys(icons).map(icon).join("")}</div>
<script id="snapshot" type="application/json">${json(data)}</script>
<script type="module">${script}</script>
</body>
</html>
`;
}
