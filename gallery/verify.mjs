// Opt-in release check. The build and browser never contact GitHub.
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { catalog, digest } from "./catalog.mjs";

const execute = promisify(execFile);
const read = async (...args) =>
  (
    await execute("gh", ["api", "--hostname", "github.com", ...args], {
      encoding: "buffer",
      maxBuffer: 36 * 1024 * 1024,
      timeout: 90000,
    })
  ).stdout;
const query = async (body) =>
  JSON.parse(await read("graphql", "-f", "query=query {" + body + "}")).data;
const full = process.argv.slice(2).includes("--full");
const branch = "refs/heads/product/ready-20261212";
const { projects } = catalog();
const problems = [];
for (let start = 0; start < projects.length; start += 12) {
  const batch = projects.slice(start, start + 12);
  const response = await query(
    batch
      .map(
        ({ repo, revision }, i) =>
          "r" +
          i +
          ':repository(owner:"PHJ2000",name:' +
          JSON.stringify(repo) +
          ") {nameWithOwner isFork isArchived isDisabled visibility ref(qualifiedName:" +
          JSON.stringify(branch) +
          '){target{oid}} object(expression:"' +
          revision +
          ':README.md"){...on Blob {oid}}}',
      )
      .join("\n"),
  );
  for (const [i, p] of batch.entries()) {
    const v = response["r" + i];
    if (
      v?.nameWithOwner !== "PHJ2000/" + p.repo ||
      v.isFork ||
      v.isArchived ||
      v.isDisabled ||
      v.visibility !== "PUBLIC" ||
      !v.object?.oid
    ) {
      problems.push(
        p.repo + " is unavailable or has changed visibility, name or status",
      );
    } else if (v.ref?.target?.oid !== p.revision)
      problems.push(p.repo + " changed since the snapshot");
  }
}
if (problems.length) throw Error(problems.join("\n"));
console.log(projects.length, "public repositories at the expected revisions");
if (full) {
  for (const p of projects.filter((p) => p.html)) {
    // Consume bytes directly. Some gh CLI versions reformat control escapes in raw text.
    const url =
      "https://raw.githubusercontent.com/PHJ2000/" +
      p.repo +
      "/" +
      p.revision +
      "/" +
      p.html.path;
    const response = await fetch(url, {
      signal: AbortSignal.timeout(90000),
      redirect: "error",
      credentials: "omit",
    });
    if (!response.ok) throw Error(p.repo + " HTTP " + response.status);
    const bytes = Buffer.from(await response.arrayBuffer());
    if (digest(bytes) !== p.html.digest || bytes.length !== p.html.size)
      throw Error("File mismatch " + p.repo);
    console.log(p.html.filename, bytes.length, "bytes verified");
  }
}
