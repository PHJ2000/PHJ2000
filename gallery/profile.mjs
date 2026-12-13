import { htmlURL, repoURL, sizeLabel } from "./engine.mjs";

const base = "https://github.com/";
const team = {
  wigul: "SaGongSa-404/404_BE",
  beach: "Beach-complex/Beach_complex",
};
const portfolio = "https://phj2000.github.io/portfolio/";
export const play =
  "https://play.google.com/store/apps/details?id=com.sa0sa.wigul";
export const escapeMD = (s) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/([\\*_[\]`|~])/gu, "\\$1");
const link = (s, url) => `[${escapeMD(s)}](${url})`;
export const pdfURL = (data, en) =>
  base +
  "PHJ2000/portfolio/blob/" +
  data.projects.find((p) => p.repo === "portfolio").revision +
  (en ? "/portfolio-en.pdf" : "/portfolio.pdf");
const portableCount = (rows) => rows.filter((x) => x.html).length;
const stack = [
  ["Backend", "Java 21, Spring Boot, MVC, Security, JPA"],
  ["Data", "PostgreSQL, PostGIS, Redis, Flyway"],
  ["Testing", "JUnit 5, MockMvc, Testcontainers, JaCoCo"],
  ["Delivery", "GitHub Actions, Docker, GHCR, AWS EC2, GCP VM, Caddy"],
  [
    "Observability",
    "Micrometer Tracing, OpenTelemetry, Tempo, Loki, Alloy, Grafana",
  ],
];

export function profile(data, history, en) {
  const { stats, entries, through, external } = history;
  const t = (ko, english) => (en ? english : ko);
  const pr = (repo, n, title = "#" + n) => {
    const entry = entries.find((p) => p.repo === repo && p.id === n);
    if (!entry) throw Error("Missing PR " + repo + "#" + n);
    return link(title, entry.url);
  };
  const project = (repo) => {
    const p = data.projects.find((r) => r.repo === repo);
    return link(p.name[+en], repoURL(p));
  };
  const gallery = t("프로젝트 목록", "Project index");
  const listings = en ? "PROJECTS.en.md" : "PROJECTS.md";
  const intro = t(
    "Java와 Spring으로 백엔드를 개발합니다. 같은 요청이 두 번 도착하거나 서버가 저장 도중에 멈춰도 데이터가 일관되도록 설계하고, 동시 요청과 재시작을 테스트로 확인합니다.",
    "I build Java and Spring backends. I use concurrent requests and restart tests to check that retries and interrupted writes leave data consistent.",
  );
  const rows = [
    [
      pr(team.wigul, 246, t("목록 조회", "List queries")),
      t(
        "페이지의 게시글 ID로 투표를 일괄 조회하고 작성자와 상품을 함께 읽었습니다. 20건을 조회할 때 준비한 SQL 문 수가 투표 목록은 **44 → 4**, 내 게시글은 **24 → 5**로 줄었습니다.",
        "I batched vote lookups and joined authors and products. Prepared statements for 20 items fell from **44 to 4** for voted posts and **24 to 5** for my posts.",
      ),
    ],
    [
      pr(team.wigul, 180, t("다시 보내기", "Retries")),
      t(
        "사용자와 Idempotency-Key를 묶어 같은 요청에는 이전 결과를 돌려줍니다. 별도 요청으로 같은 상품을 저장할 수 있습니다.",
        "I scoped idempotency keys to users. A retry returns the original result while a new request can save the same item again.",
      ),
    ],
    [
      pr(team.wigul, 48, t("구매 결정", "Purchase decisions")),
      t(
        "결정, 예산, 알림과 이력을 한 트랜잭션에 저장했습니다. 알림 저장 실패 시 전체 취소와 동시 결정 시 한 번만 차감되는지 검사했습니다.",
        "I committed decisions, budgets, reminders and history together. Tests cover rollback on reminder failure and a single debit under concurrent requests.",
      ),
    ],
    [
      pr(team.wigul, 224, t("상품 수집", "Shopping links")),
      t(
        "같은 URL의 요청을 병합하고 캐시를 두었습니다. " +
          pr(team.wigul, 260, "시도 번호") +
          "를 확인해 늦게 끝난 작업의 덮어쓰기를 막았습니다.",
        "I coalesced requests for the same URL, added a cache and checked " +
          pr(team.wigul, 260, "attempt IDs") +
          " so stale workers cannot overwrite results.",
      ),
    ],
    [
      pr(team.wigul, 174, t("배포", "Delivery")),
      t(
        "GCP QA 서버에서 후보 버전의 상태를 검사한 다음 Caddy로 트래픽을 전환하고 복귀하는 절차를 연습했습니다.",
        "I rehearsed a standby deployment on a GCP QA machine, checking the candidate before switching traffic through Caddy and switching back.",
      ),
    ],
  ];
  const beach = [
    [
      pr(team.beach, 155, t("중복 예약", "Duplicate bookings")),
      t(
        "같은 시간에 10건을 동시에 요청하는 통합 테스트에서 **201 응답 1건, 409 응답 9건, DB 저장 1건**을 확인했습니다.",
        "An integration test with ten concurrent requests for one slot returned **one 201, nine 409s and one stored booking**.",
      ),
    ],
    [
      pr(team.beach, 271, t("인증 메일", "Email recovery")),
      t(
        "메일 작업을 DB에 보관하고 재시작과 작업자 교체를 검사했습니다. SMTP 수락 후 DB 기록에 실패하면 메일이 중복 발송될 수 있습니다.",
        "I persisted email jobs and tested restarts and worker handoffs. A database failure after SMTP acceptance can still cause duplicate mail.",
      ),
    ],
    [
      pr(team.beach, 96, t("상태 수집", "Conditions")),
      t(
        "주기적으로 수집한 혼잡도와 날씨의 관측 이력과 현재 조회 값을 따로 관리했습니다.",
        "I separated historical observations from current weather and crowd readings.",
      ),
    ],
    [
      pr(team.beach, 243, t("관측과 배포", "Tracing and delivery")),
      t(
        "HTTP부터 비동기 이메일과 스케줄러까지 추적하고 Grafana에서 로그와 연결했습니다. " +
          pr(team.beach, 209, "EC2 배포") +
          "에는 커밋별 이미지와 상태 확인을 넣었습니다.",
        "I linked traces across HTTP, email and scheduled jobs to logs in Grafana. The " +
          pr(team.beach, 209, "EC2 workflow") +
          " uses per-commit images and health checks.",
      ),
    ],
  ];
  const issues = [
    [
      "javaparser/javaparser",
      5151,
      "JavaParser",
      t(
        "출력 중 단항 부호 두 개가 감소 연산자로 바뀌는 오류",
        "Two unary minus signs printed as a decrement operator",
      ),
    ],
    [
      "RoaringBitmap/RoaringBitmap",
      853,
      "RoaringBitmap",
      t(
        "값 삭제로 내부 저장 구조가 바뀌면 직렬화가 깨지는 오류",
        "Serialization broke after a removal replaced a bitmap container",
      ),
    ],
    [
      "networknt/json-schema-validator",
      1291,
      "JSON Schema Validator",
      t(
        "큰 홀수가 부동소수점 변환 후 짝수로 판정되는 오류",
        "A large odd integer passed a multiple-of-two test after rounding",
      ),
    ],
    [
      "jdbc-observations/datasource-proxy",
      135,
      "datasource-proxy",
      t(
        "SQL 안의 제어 문자 때문에 JSON 로그를 읽지 못하는 오류",
        "Control characters in SQL produced invalid JSON logs",
      ),
    ],
  ];
  const table = (items) =>
    [
      t("| 작업 | 구현과 확인 |", "| Work | Implementation and checks |"),
      "| --- | --- |",
      ...items.map((r) => "| " + r.join(" | ") + " |"),
    ].join("\n");
  const size = data.projects.length;
  const ready = portableCount(data.projects);
  return (
    [
      "# 박재홍 · Backend Engineer",
      [
        t("[English](PROFILE.en.md)", "[한국어](README.md)"),
        link(t("공개 포트폴리오", "Portfolio"), portfolio),
        link(t("검토용 PDF", "Portfolio PDF"), pdfURL(data, en)),
        link(gallery, listings),
        "[PR " + t("기록", "index") + "](PULL_REQUESTS.md)",
      ].join(" · "),
      intro,
      "## " + t("프로젝트", "Backend projects"),
      "### " +
        link(t("위굴", "Wigul"), base + team.wigul) +
        " · " +
        link("Google Play", play),
      t(
        "구매 전에 예산을 확인하고 결정을 기록한 뒤 7일 후 돌아보는 소비 기록 서비스입니다. 백엔드와 배포를 맡았습니다.",
        "A spending journal with a budget check and a seven-day follow-up. I worked on the backend and deployments.",
      ),
      table(rows),
      "### " + link("Beach Complex", base + team.beach),
      t(
        "가까운 해수욕장을 찾아 날씨와 혼잡도를 보고 예약하는 서비스입니다. 예약, 알림과 운영 환경을 구현했습니다.",
        "A location-based service for beach conditions and bookings. I worked on reservations, notifications and infrastructure.",
      ),
      table(beach),
      "## " + t("오픈소스 기여", "Open-source contributions"),
      t(
        `외부 공개 저장소 **${external}곳**에서 제가 작성한 PR **${stats.external}건**이 병합됐습니다. 아래 네 건은 경계값과 출력 형식에 관한 수정입니다.`,
        `I authored **${stats.external} merged pull requests** across **${external} external public repositories**. These four address edge cases in numeric checks, formatting and serialization.`,
      ),
      [
        t("| 프로젝트 | 수정한 문제 |", "| Project | Bug fixed |"),
        "| --- | --- |",
        ...issues.map(
          ([r, n, s, d]) => "| " + pr(r, n, s + " #" + n) + " | " + d + " |",
        ),
      ].join("\n"),
      t(
        `[전체 PR 기록](PULL_REQUESTS.md)에는 위굴 ${stats.wigul}건과 Beach Complex ${stats.beach}건도 구분해 실었습니다. 집계 기준일은 ${through} 한국 시각입니다.`,
        `The [full record](PULL_REQUESTS.md) lists Wigul (${stats.wigul}) and Beach Complex (${stats.beach}) separately. It covers merges through ${through} in Seoul.`,
      ),
      "## " + t("개인 프로젝트", "Personal projects"),
      t(
        `${project("civic-atlas")}에서 시설 민원을 배정하고, ${project("k8s-network-simulation")}에서 네트워크 대기를 비교하고, ${project("learnGit1")}에서 Git으로 첫 커밋을 연습할 수 있습니다.`,
        `Assign service requests in ${project("civic-atlas")}, compare network queues in ${project("k8s-network-simulation")} or practice a first commit in ${project("learnGit1")}.`,
      ),
      t(
        `[공개 프로젝트 ${size}개](${listings}) · [화면으로 찾아보기](Projects.html) · [단일 HTML ${ready}개](APPS.md)`,
        `[${size} public projects](${listings}) · [Visual catalog](Projects.html) · [${ready} single-file apps](APPS.md)`,
      ),
      t(
        "링크는 개발 브랜치에서 확인한 버전입니다. 화면으로 찾아보려면 Projects.html에서 **Download raw file**을 눌러 파일을 저장하고 브라우저로 여세요.",
        "The links point to reviewed development snapshots. Choose **Download raw file** on Projects.html, open it in your browser and select EN.",
      ),
      "## " + t("사용 기술", "Technologies"),
      stack.map(([k, v]) => "- **" + k + "** · " + v).join("\n"),
    ].join("\n\n") + "\n"
  );
}

export function directory(data, en) {
  const i = +en;
  const t = (ko, english) => (en ? english : ko);
  const entries = [
    t("# 개인 프로젝트", "# Personal projects"),
    t(
      "[English](PROJECTS.en.md) · [프로필](README.md) · [HTML 앱](APPS.md) · [기여 기록](PULL_REQUESTS.md)",
      "[한국어](PROJECTS.md) · [Profile](PROFILE.en.md) · [Single-file apps](APPS.md) · [Contributions](PULL_REQUESTS.md)",
    ),
    t(
      `공개 프로젝트 ${data.projects.length}개를 용도별로 나눴습니다. 프로젝트 이름은 개발 브랜치에서 확인한 커밋에 연결됩니다. 배포 상태와 사용 조건은 저장소별로 확인하세요.`,
      `Browse ${data.projects.length} public projects by task. Each name links to a reviewed commit on a development branch. Check the repository for deployment status and terms of use.`,
    ),
    t(
      "화면과 사용 예를 비교하려면 [Projects.html](Projects.html)에서 **Download raw file**을 눌러 저장한 뒤 브라우저로 여세요. [만드는 방법](GUIDE.md)",
      "Choose **Download raw file** on [Projects.html](Projects.html), open it in a browser and select EN to compare screenshots and examples. [Build guide](GUIDE.md)",
    ),
  ];
  for (const [key, label] of Object.entries(data.areas)) {
    entries.push("## " + label[i]);
    const rows = data.projects.filter((p) => p.area === key);
    entries.push(
      [
        t(
          "| 프로젝트 | 할 수 있는 일 | 실행 |",
          "| Project | What it does | Run |",
        ),
        "| --- | --- | --- |",
        ...rows
          .map((p) =>
            [
              link(p.name[i], repoURL(p)) +
                " · " +
                link(t("화면", "Preview"), "previews/" + p.repo + ".png"),
              escapeMD(p.intro[i]),
              p.html
                ? link("HTML", htmlURL(p))
                : data.modes[p.mode][i] + " · " + escapeMD(p.tags[0]),
            ].join(" | "),
          )
          .map((s) => "| " + s + " |"),
      ].join("\n"),
    );
  }
  return entries.join("\n\n") + "\n";
}

export function files(data) {
  const rows = data.projects.filter((p) => p.html);
  return (
    [
      "# 브라우저에서 바로 여는 도구 · Single-file apps",
      "[프로젝트 목록](PROJECTS.md) · [Projects](PROJECTS.en.md) · [SHA-256](SHA256SUMS.txt)",
      "목록의 파일을 눌러 GitHub에서 **Download raw file**로 저장하세요. 저장한 HTML을 최신 데스크톱 브라우저에서 열면 됩니다. 각 앱은 별도로 실행됩니다. 여백의 원래 파일명은 index.html입니다. 같은 폴더에 저장할 때에는 Yeobaek.html로 바꾸세요.",
      "Choose **Download raw file** in the GitHub file view. Open the saved HTML in a modern desktop browser. Each app runs separately. Rename Yeobaek’s index.html to Yeobaek.html if saving everything in one folder.",
      "연습 코드는 신뢰하는 것만 실행하세요. 브라우저를 바꾸거나 파일을 옮기기 전에 기록을 백업하세요. 생성한 파일을 공유할 때는 개인정보와 자료 사용 권한을 확인하세요.",
      "Only run trusted code. Back up your work before switching browsers or moving files. Check for personal information and permission to share exported material.",
      [
        "| 앱 · App | 파일 · File | 크기 · Size | 안내 · Guide |",
        "| --- | --- | ---: | --- |",
        ...rows.map(
          (p) =>
            "| " +
            p.name.join(" · ") +
            " | " +
            link(p.html.path.split("/").at(-1), htmlURL(p)) +
            " | " +
            sizeLabel(p.html.size) +
            " | " +
            link(p.repo, repoURL(p)) +
            " |",
        ),
      ].join("\n"),
      "파일과 SHA256SUMS.txt를 한 폴더에 두고 Linux에서 `sha256sum -c SHA256SUMS.txt`, macOS에서 `shasum -a 256 -c SHA256SUMS.txt`를 실행합니다. 선택한 파일만 확인하려면 목록에서 해당 행과 PowerShell의 `Get-FileHash .\\Galpi.html -Algorithm SHA256` 결과를 대조하세요.",
      "To verify one file, compare its SHA-256 digest with the matching line in SHA256SUMS.txt. The commands above cover a full directory on Linux or macOS and a single file on PowerShell.",
    ].join("\n\n") + "\n"
  );
}

export function pullRequests(history) {
  const { entries, stats, external, repositories, through } = history;
  const intro = [
    "# 병합된 공개 PR · Merged pull requests",
    "[프로필](README.md) · [English profile](PROFILE.en.md) · [JSON](gallery/merged.json)",
    `${through} 한국 시각까지 PHJ2000이 직접 작성하고 병합된 공개 PR **${entries.length}건**을 **${repositories}개 저장소**에서 확인했습니다. 외부 기여는 ${external}개 저장소의 ${stats.external}건입니다. 팀 프로젝트 두 곳의 수치는 따로 표시합니다.`,
    `This snapshot covers **${entries.length} public pull requests across ${repositories} repositories** authored by PHJ2000 and merged through ${through} in Seoul. The first section covers ${stats.external} contributions across ${external} external repositories. The two team projects follow separately.`,
    "같은 수정이 여러 브랜치에 병합되면 PR마다 한 건으로 셉니다. 개인 소유 저장소, 두 서비스의 다른 팀 저장소, 2025-PULSE와 ApptiveDev는 제외했습니다. 집계일 이후에 저장소 공개 범위와 제목이 달라질 수 있습니다.",
    "Each merged PR counts once, including backports. The list excludes my repositories, other repositories in the two teams, 2025-PULSE and ApptiveDev. Titles and visibility may change.",
  ];
  for (const [key, title] of [
    ["external", "외부 기여 · External contributions"],
    ["wigul", "위굴 · Wigul"],
    ["beach", "Beach Complex"],
  ]) {
    const rows = entries.filter((e) => e.group === key);
    intro.push("## " + title + " (" + rows.length + ")");
    intro.push(
      [
        "| KST | 저장소 · Repository | PR |",
        "| --- | --- | --- |",
        ...rows.map(
          (p) =>
            "| " +
            p.day +
            " | " +
            escapeMD(p.repo) +
            " | " +
            link("#" + p.id + " " + p.heading.trim(), p.url) +
            " |",
        ),
      ].join("\n"),
    );
  }
  return intro.join("\n\n") + "\n";
}
