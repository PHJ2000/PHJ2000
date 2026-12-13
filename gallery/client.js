// Appended to engine.mjs as a single in-page module by the static build.
const $ = (key) => document.getElementById(key);
const doc = document.documentElement;
const data = JSON.parse($("snapshot").textContent);
const rows = searchIndex(data.projects, data.areas, data.modes);
const byName = new Map(rows.map((p) => [p.repo, p]));
const bundled = doc.dataset.local === "1";
const initial = doc.dataset.default;
let state = restore(location.hash, data, initial);
let visible = [];
let focusBack;
let fromHistory = false;
let zoomed = false;
const t = (ko, en) => (state.lang === "en" ? en : ko);
const pick = (pair) => pair[Number(state.lang === "en")];
const svg = (name) =>
  $("icons")
    .querySelector("." + name)
    .cloneNode(true);
function node(name, cls = "", value) {
  const el = document.createElement(name);
  if (cls) el.className = cls;
  if (value !== undefined) el.textContent = value;
  return el;
}
function button(cls, label, action, symbol) {
  const el = node("button", cls);
  el.type = "button";
  if (symbol) el.append(svg(symbol));
  el.append(label);
  el.addEventListener("click", action);
  return el;
}
function link(cls, title, url, arrow = true) {
  const el = node("a", cls, title);
  el.href = url;
  el.target = "_blank";
  el.rel = "noopener noreferrer";
  if (arrow) el.append(svg("arrow"));
  return el;
}
function pressed(el, val) {
  el.setAttribute("aria-pressed", String(Boolean(val)));
}
function persist(push = false) {
  if (fromHistory) return;
  const suffix = fragment(state, initial);
  if (location.hash === suffix) return;
  const url = location.href.split("#")[0] + suffix;
  try {
    history[push ? "pushState" : "replaceState"](null, "", url);
  } catch {
    if (push) location.hash = suffix;
    else location.replace(url);
  }
}
function translate() {
  doc.lang = state.lang;
  document.title = t("개인 프로젝트", "Projects") + " · PHJ2000";
  document.querySelectorAll("[data-label-ko]").forEach((el) => {
    el.setAttribute("aria-label", el.dataset[t("labelKo", "labelEn")]);
  });
  document
    .querySelectorAll("option[data-ko]")
    .forEach((el) => (el.textContent = el.dataset[state.lang]));
  $("language").textContent = t("EN", "한국어");
  $("query").placeholder = $("query").dataset[state.lang];
  $("pdf").href = $("pdf").dataset[state.lang];
}
function updateShelf() {
  const count = state.selected.length;
  $("shelf").hidden = !count;
  document.body.classList.toggle("shelf", !!count);
  $("number").textContent = count + "/3";
  $("chosen").replaceChildren(
    ...state.selected.map((repo) => {
      const p = byName.get(repo);
      const title = pick(p.name);
      const item = button("choice", "", () => {
        choose(repo);
        (state.selected.length
          ? $("compare")
          : $("p-" + repo).querySelector(".pick")
        ).focus();
      });
      item.setAttribute("aria-label", title + t(" 빼기", " remove"));
      item.append(node("span", "", title), svg("close"));
      return item;
    }),
  );
  for (const el of document.querySelectorAll(".pick[data-pick]")) {
    const on = state.selected.includes(el.dataset.pick);
    pressed(el, on);
    el.disabled = !on && count === maxSelection;
    el.title = el.disabled
      ? t(
          "비교 목록에서 하나를 빼고 추가하세요",
          "Remove a project to make room",
        )
      : t("최대 3개 비교", "Compare up to three projects");
  }
}
function choose(repo) {
  state.selected = toggleSelection(state.selected, repo);
  const n = state.selected.length;
  $("status").textContent = t(
    "비교 목록 " + n + "개",
    "Selected " + n + " of 3 projects",
  );
  if (state.compare && !n) {
    dismiss();
    return;
  }
  updateShelf();
  if (state.compare) showDialog(true);
  persist();
}
function toFile(selection) {
  if (!selection.length) return;
  const content = toMarkdown(selection, state.lang, data.asOf);
  const url = URL.createObjectURL(
    new Blob([content], { type: "text/markdown;charset=utf-8" }),
  );
  const a = node("a");
  a.href = url;
  a.download = "PHJ2000-" + state.lang + "-" + selection.length + ".md";
  a.hidden = true;
  // A modal makes the rest of the document inert.
  ($("detail").open ? $("body") : document.body).append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
function results() {
  for (const key of ["area", "mode", "tag", "sort"]) $(key).value = state[key];
  if ($("query").value !== state.q) $("query").value = state.q;
  document
    .querySelectorAll(".topics button")
    .forEach((el) => pressed(el, el.dataset.area === state.area));
  pressed(
    $("files"),
    state.mode === "file" && !state.area && !state.q && !state.tag,
  );
  pressed($("list"), state.view === "list");
  pressed($("grid"), !state.view);
  const choices = matches(rows, state);
  visible = choices;
  const filter = Boolean(state.q || state.mode || state.area || state.tag);
  const out = $("projects");
  out.classList.toggle("listed", !!state.view);
  const order = new Set(choices.map((p) => p.repo));
  for (const tile of out.children)
    tile.hidden = !order.has(tile.dataset.project);
  const displayed = [...out.children].filter((el) => !el.hidden);
  if (displayed.some((card, i) => card.dataset.project !== choices[i]?.repo))
    out.append(...choices.map((p) => $("p-" + p.repo)));
  $("empty").hidden = !!choices.length;
  $("save").disabled = !choices.length;
  $("save").title = t(
    "현재 목록을 Markdown으로 저장",
    "Save results as Markdown",
  );
  $("print").disabled = !choices.length;
  $("count").textContent = filter
    ? t(
        "검색 결과 " + choices.length + "개",
        choices.length + (choices.length === 1 ? " match" : " matches"),
      )
    : t("전체 " + rows.length + "개", rows.length + " projects");
  $("reset").hidden = !filter;
  updateShelf();
  persist();
}
function reset(mode = "") {
  Object.assign(state, { q: "", area: "", mode, tag: "", sort: "" });
  results();
}
function topOfResults() {
  $("controls").scrollIntoView({ block: "start" });
}
function toolsFor(p) {
  const section = node("section", "description");
  section.append(node("p", "slug", p.repo + "  /  " + p.revision.slice(0, 7)));
  if (state.compare) section.append(node("h3", "", pick(p.name)));
  section.append(node("p", "lead", pick(p.intro)));
  const terms = node("div", "tags");
  for (const tag of p.tags) terms.append(node("span", "", tag));
  section.append(terms);
  const notes = node("dl");
  for (const [name, value] of [
    [t("시작하기", "Try it"), pick(p.start)],
    [t("참고", "Good to know"), pick(p.limits)],
  ])
    notes.append(node("dt", "", name), node("dd", "", value));
  section.append(notes);
  const buttons = node("div", "links");
  if (p.html)
    buttons.append(
      link(
        "primary",
        bundled ? t("앱 열기", "Open app") : t("HTML 파일", "Get HTML"),
        bundled ? "apps/" + p.html.filename : htmlURL(p),
      ),
    );
  if (p.repo === "portfolio")
    buttons.append(link("primary", t("PDF 보기", "Read PDF"), $("pdf").href));
  buttons.append(
    link(
      p.html || p.repo === "portfolio" ? "plain" : "primary",
      t("저장소 안내", "Repository"),
      repoURL(p),
    ),
  );
  if (!state.compare) {
    const choice = button(
      "pick",
      t("비교", "Compare"),
      () => choose(p.repo),
      "plus",
    );
    choice.prepend(svg("tick"));
    choice.dataset.pick = p.repo;
    buttons.append(choice);
  }
  section.append(buttons);
  if (p.html) {
    if (!bundled)
      section.append(node("p", "hint", fileInstructions(state.lang === "en")));
    const details = node("details", "hash");
    const file = bundled ? p.html.filename : p.html.path.split("/").at(-1);
    details.append(
      node("summary", "", file + " · " + sizeLabel(p.html.size) + " · SHA-256"),
      node("code", "", p.html.digest),
    );
    section.append(details);
  }
  return section;
}
function media(p) {
  const box = node("div", "preview");
  const image = $("p-" + p.repo)
    .querySelector("img")
    .cloneNode();
  image.loading = "eager";
  image.alt = pick(p.name) + t(" 실행 화면", " screenshot");
  const preview = button("enlarge", "", () => {
    if (state.compare) {
      openItem(p.repo);
      return;
    }
    zoomed = !zoomed;
    $("detail").classList.toggle("zoom", zoomed);
    pressed(preview, zoomed);
    preview.setAttribute(
      "aria-label",
      zoomed
        ? t("화면 줄이기", "Reduce screenshot")
        : t("화면 확대", "Enlarge screenshot"),
    );
    $("body").scrollTop = 0;
    viewport.scrollLeft = viewport.scrollTop = 0;
    viewport.tabIndex = zoomed ? 0 : -1;
    if (zoomed) viewport.focus({ preventScroll: true });
  });
  preview.setAttribute(
    "aria-label",
    state.compare
      ? pick(p.name) + t(" 자세히", " details")
      : t("화면 확대", "Enlarge screenshot"),
  );
  if (!state.compare) pressed(preview, false);
  preview.append(image, svg("expand"));
  const viewport = node("div", "viewport");
  viewport.setAttribute("role", "group");
  viewport.setAttribute("aria-label", image.alt);
  viewport.append(preview);
  box.append(viewport);
  const credit = $("p-" + p.repo).querySelector(".credit");
  if (credit) box.append(credit.cloneNode(true));
  box.append(
    node(
      "p",
      "caption",
      pick(data.areas[p.area]) + "   /   " + pick(data.modes[p.mode]),
    ),
  );
  return box;
}
function rowFor(p) {
  const el = node("article", "project-detail");
  el.append(media(p), toolsFor(p));
  return el;
}
function selectedRows() {
  return state.item
    ? [byName.get(state.item)]
    : state.selected.map((k) => byName.get(k));
}
function showDialog(keepFocus = false) {
  const modal = $("detail");
  zoomed = false;
  modal.classList.remove("zoom");
  modal.classList.toggle("comparison", state.compare);
  $("detailTitle").textContent = state.compare
    ? t("프로젝트 비교", "Compare projects")
    : pick(byName.get(state.item).name);
  const picked = selectedRows(),
    body = $("body");
  const gallery = node("div", "dialog-grid");
  for (const p of picked) gallery.append(rowFor(p));
  body.replaceChildren(gallery);
  if (state.compare) {
    gallery.dataset.count = picked.length;
    const controls = node("div", "comparison-actions");
    controls.append(
      button("plain", t("목록으로", "Back to projects"), dismiss),
      button(
        "primary",
        t("선택한 목록 저장", "Save selection"),
        () => toFile(picked),
        "file",
      ),
    );
    body.append(controls);
  }
  updateShelf();
  body.scrollTop = 0;
  if (!modal.open) modal.showModal();
  if (!keepFocus) $("exit").focus({ preventScroll: true });
}
function openItem(repo) {
  const modal = $("detail");
  if (!modal.open) focusBack = $("p-" + repo).querySelector(".open");
  state.compare = false;
  state.item = repo;
  persist(true);
  showDialog();
}
function dismiss() {
  state.item = "";
  state.compare = false;
  persist();
  closeModal();
  updateShelf();
}
function closeModal() {
  if ($("detail").open) $("detail").close();
  if (focusBack?.isConnected && !focusBack.closest("[hidden]"))
    focusBack.focus({ preventScroll: true });
  focusBack = null;
}
function navigate() {
  const modal = $("detail");
  fromHistory = true;
  state = restore(location.hash, data, initial);
  translate();
  results();
  if (state.item || state.compare) showDialog();
  else if (modal.open) closeModal();
  fromHistory = false;
}
function goTo(el) {
  el.focus({ preventScroll: true });
  el.scrollIntoView({ block: "start" });
}
$("language").addEventListener("click", (e) => {
  e.preventDefault();
  state.lang = t("en", "ko");
  translate();
  results();
});
for (const id of ["area", "mode", "tag", "sort"])
  $(id).addEventListener("change", (e) => {
    state[id] = e.target.value;
    results();
  });
for (const el of document.querySelectorAll(".topics button"))
  el.addEventListener("click", () => {
    state.area = el.dataset.area;
    results();
  });
$("query").addEventListener("input", (e) => {
  state.q = e.target.value;
  results();
});
$("query").addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.isComposing) {
    e.preventDefault();
    topOfResults();
  }
});
$("files").addEventListener("click", () => {
  reset($("files").getAttribute("aria-pressed") === "true" ? "" : "file");
  $("query").focus({ preventScroll: true });
  topOfResults();
});
for (const id of ["again", "reset"])
  $(id).addEventListener("click", () => {
    reset();
    $("query").focus({ preventScroll: true });
    topOfResults();
  });
for (const id of ["grid", "list"])
  $(id).addEventListener("click", () => {
    state.view = id === "list" ? id : "";
    results();
  });
$("projects").addEventListener("click", (e) => {
  const el = e.target.closest(".open,.pick");
  if (!el) return;
  if (el.matches(".pick")) choose(el.dataset.pick);
  else if (
    !e.ctrlKey &&
    !e.shiftKey &&
    !e.altKey &&
    !e.metaKey &&
    e.button === 0
  ) {
    e.preventDefault();
    openItem(el.closest("article").dataset.project);
  }
});
$("compare").addEventListener("click", () => {
  if (!state.selected.length) return;
  focusBack = $("compare");
  state.compare = true;
  persist(true);
  showDialog();
});
$("clear").addEventListener("click", () => {
  const item = state.selected.find((k) => !$("p-" + k).hidden);
  state.selected = [];
  updateShelf();
  persist();
  (item ? $("p-" + item).querySelector(".pick") : $("query")).focus();
});
$("exit").addEventListener("click", dismiss);
$("detail").addEventListener("cancel", (e) => {
  e.preventDefault();
  if (zoomed) {
    const image = $("detail").querySelector(".enlarge");
    image.click();
    image.focus({ preventScroll: true });
  } else dismiss();
});
$("detail").addEventListener("click", (e) => {
  if (e.target !== e.currentTarget) return;
  const r = e.currentTarget.getBoundingClientRect();
  if (
    e.clientX < r.left ||
    e.clientX > r.right ||
    e.clientY < r.top ||
    e.clientY > r.bottom
  )
    dismiss();
});
window.addEventListener("hashchange", navigate);
$("save").addEventListener("click", () => toFile(visible));
for (const id of ["print", "printDetails"])
  $(id).addEventListener("click", () => window.print());
window.addEventListener("beforeprint", () => {
  const print = $("paper");
  const detail = $("detail").open;
  const selection = detail ? selectedRows() : visible;
  print.classList.toggle("detailed", detail);
  print.replaceChildren(
    node("h1", "", t("개인 프로젝트", "Projects") + " · PHJ2000"),
  );
  print.append(
    node(
      "p",
      "",
      data.asOf +
        "   /   " +
        t(
          selection.length + "개",
          selection.length +
            (selection.length === 1 ? " project" : " projects"),
        ),
    ),
  );
  for (const p of selection) {
    const item = node("article");
    item.append(
      link("title", pick(p.name), repoURL(p), false),
      node(
        "small",
        "",
        p.repo +
          " · " +
          p.revision.slice(0, 7) +
          "   /   " +
          pick(data.modes[p.mode]),
      ),
    );
    if (detail) {
      const image = $("p-" + p.repo)
        .querySelector("img")
        .cloneNode();
      image.loading = "eager";
      item.append(image);
      const credit = $("p-" + p.repo).querySelector(".credit");
      if (credit) item.append(credit.cloneNode(true));
    }
    item.append(node("p", "", pick(p.intro)));
    if (detail) {
      for (const [heading, info] of [
        [t("시작하기", "Try it"), p.start],
        [t("참고", "Good to know"), p.limits],
      ]) {
        const line = node("p");
        line.append(node("strong", "", heading + " · "), pick(info));
        item.append(line);
      }
      item.append(node("p", "paper-url", repoURL(p)));
    }
    if (p.html)
      item.append(
        link(
          "paper-app",
          p.html.filename + " · " + sizeLabel(p.html.size),
          htmlURL(p),
          false,
        ),
      );
    print.append(item);
  }
});
window.addEventListener("afterprint", () => $("paper").replaceChildren());
for (const el of document.querySelectorAll('a[href="#top"]'))
  el.addEventListener("click", (e) => {
    e.preventDefault();
    goTo(document.querySelector(".brand"));
  });
document.querySelector(".skip").addEventListener("click", (e) => {
  e.preventDefault();
  goTo($("projects"));
});
document.addEventListener("keydown", (e) => {
  if (
    e.key === "/" &&
    !e.metaKey &&
    !e.ctrlKey &&
    !e.altKey &&
    !e.isComposing &&
    !$("detail").open &&
    !e.target.matches("input,select,textarea")
  ) {
    e.preventDefault();
    $("query").focus();
    $("query").select();
  }
});
doc.classList.add("ready");
navigate();
