import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  catalog,
  contributions,
  digest,
  picture,
  read,
  root,
} from "./catalog.mjs";
import { directory, files, profile, pullRequests } from "./profile.mjs";
import { page } from "./page.mjs";

const data = catalog();
const history = contributions();
const check = process.argv.includes("--check");
for (const p of data.projects) picture(p);
const outputs = {
  "README.md": profile(data, history, false),
  "PROFILE.en.md": profile(data, history, true),
  "PROJECTS.md": directory(data, false),
  "PROJECTS.en.md": directory(data, true),
  "APPS.md": files(data),
  "PULL_REQUESTS.md": pullRequests(history),
  "index.html": page(data),
  "en.html": page(data, { lang: "en" }),
  "Projects.html": page(data, { embedded: true }),
};
const lines = data.projects
  .filter((p) => p.html)
  .map((p) => p.html.digest + "  " + p.html.filename);
lines.push(digest(outputs["Projects.html"]) + "  Projects.html");
outputs["SHA256SUMS.txt"] = lines.join("\n") + "\n";
for (const [name, content] of Object.entries(outputs)) {
  const dest = resolve(root, name);
  if (!check) writeFileSync(dest, content);
  else if (!existsSync(dest) || !read(name).equals(Buffer.from(content)))
    throw Error("Regenerate " + name);
}
if (process.argv.includes("--local")) {
  const dest = resolve(root, ".work");
  mkdirSync(dest, { recursive: true });
  writeFileSync(
    resolve(dest, "local.html"),
    page(data, { embedded: true, local: true }),
  );
}
console.log(
  check ? "Verified" : "Built",
  data.projects.length,
  "projects,",
  lines.length - 1,
  "portable apps,",
  history.entries.length,
  "PRs.",
);
