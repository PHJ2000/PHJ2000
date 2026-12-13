// Shared by the static HTML, the terminal and tests. No DOM or network calls.
export function normal(value) {
  return value.normalize("NFKC").toLowerCase().replace(/\s+/gu, " ").trim();
}

function initials(value) {
  return value.replace(
    /[가-힣]/gu,
    (letter) =>
      "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ"[
        Math.floor((letter.charCodeAt(0) - 44032) / 588)
      ],
  );
}

export function searchIndex(projects, areas, modes) {
  return projects.map((p) => {
    const primary = [
      p.repo,
      ...p.name,
      ...p.tags,
      ...areas[p.area],
      ...modes[p.mode],
    ];
    const terms = [
      ...primary,
      ...p.intro,
      ...p.start,
      p.html?.filename || "",
      ...primary.map(initials),
    ];
    return { ...p, lookup: normal(terms.join(" ")) };
  });
}

export function matches(rows, filter) {
  const words = normal(filter.q || "")
    .split(" ")
    .filter(Boolean);
  const hits = rows.filter(
    (p) =>
      (!filter.area || filter.area === p.area) &&
      (!filter.mode || filter.mode === p.mode) &&
      (!filter.tag || p.tags.includes(filter.tag)) &&
      words.every((word) => p.lookup.includes(word)),
  );
  if (filter.sort === "name") {
    const lang = filter.lang === "en" ? 1 : 0;
    const collator = new Intl.Collator(lang ? "en" : "ko", {
      numeric: true,
      sensitivity: "base",
    });
    hits.sort((a, b) => collator.compare(a.name[lang], b.name[lang]));
  }
  return hits;
}

export const maxSelection = 3;

export function restore(fragment, data, defaultLang = "ko") {
  const params = new URLSearchParams(fragment.replace(/^#/, "").slice(0, 4096));
  const get = (key) => params.get(key) || "";
  const one = (key, allowed, fallback = "") =>
    allowed.includes(get(key)) ? get(key) : fallback;
  const known = data.projects.map((p) => p.repo);
  const selected = [
    ...new Set(
      get("pick")
        .split(",")
        .filter((n) => known.includes(n)),
    ),
  ].slice(0, maxSelection);
  const item = one("project", known);
  return {
    lang: one("lang", ["ko", "en"], defaultLang),
    q: Array.from(get("q").replace(/[\x00-\x1f\x7f]/g, " "))
      .slice(0, 96)
      .join(""),
    area: one("area", Object.keys(data.areas)),
    mode: one("mode", Object.keys(data.modes)),
    tag: one(
      "tag",
      data.projects.flatMap((p) => p.tags),
    ),
    sort: one("sort", ["name"]),
    view: one("view", ["list"]),
    selected,
    item,
    compare: !item && selected.length > 0 && get("compare") === "1",
  };
}

export function fragment(state, defaultLang = "ko") {
  const params = new URLSearchParams();
  if (state.lang !== defaultLang) params.set("lang", state.lang);
  for (const key of ["q", "area", "mode", "tag", "sort", "view"])
    if (state[key]) params.set(key, state[key]);
  if (state.selected.length) params.set("pick", state.selected.join(","));
  if (state.item) params.set("project", state.item);
  else if (state.compare && state.selected.length) params.set("compare", "1");
  return params.size ? "#" + params.toString() : "";
}
export function toggleSelection(selected, name) {
  if (selected.includes(name))
    return selected.filter((value) => value !== name);
  if (selected.length >= maxSelection) return selected;
  return [...selected, name];
}
export function sizeLabel(n) {
  return n < 1048576
    ? Math.ceil(n / 1024) + " KiB"
    : (n / 1048576).toFixed(1) + " MiB";
}
export function repoURL(p) {
  return "https://github.com/PHJ2000/" + p.repo + "/tree/" + p.revision;
}
export function htmlURL(p) {
  return (
    "https://github.com/PHJ2000/" +
    p.repo +
    "/blob/" +
    p.revision +
    "/" +
    p.html.path
  );
}
export function fileInstructions(en) {
  return en
    ? "On GitHub choose Download raw file, then open the saved HTML in a desktop browser."
    : "GitHub 파일 화면에서 Download raw file을 눌러 저장한 뒤 데스크톱 브라우저로 여세요.";
}
export function toMarkdown(rows, lang, asOf) {
  const en = lang === "en",
    i = en ? 1 : 0;
  const plain = (value) => value.replace(/([\\*_[\]`<>|])/gu, "\\$1");
  const text = [
    "# PHJ2000 · " + (en ? "Projects" : "개인 프로젝트"),
    "",
    asOf +
      " · " +
      rows.length +
      (en ? (rows.length === 1 ? " project" : " projects") : "개"),
    "",
    en
      ? "Links point to reviewed commits on development branches. Check the README for requirements."
      : "개발 브랜치의 확인한 커밋에 연결됩니다. 각 저장소의 README에서 실행 환경을 확인하세요.",
    "",
  ];
  if (rows.some((p) => p.html)) text.push(fileInstructions(en), "");
  for (const p of rows) {
    text.push(
      "## [" + plain(p.name[i]) + "](" + repoURL(p) + ")",
      "",
      "`" + p.repo + "` · " + p.tags.map(plain).join(" · "),
      "",
      plain(p.intro[i]),
      "",
      plain(p.start[i]),
      "",
      plain(p.limits[i]),
      "",
    );
    if (p.html)
      text.push(
        "[" +
          p.html.filename +
          "](" +
          htmlURL(p) +
          ") · " +
          sizeLabel(p.html.size) +
          " · SHA-256 `" +
          p.html.digest +
          "`",
        "",
      );
  }
  return text.join("\n");
}
