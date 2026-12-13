// The order is editorial. Each string pair is Korean first, English second.
export const areas = {
  work: ["업무·협업", "Work"],
  systems: ["개발·운영", "Systems"],
  learn: ["학습", "Learning"],
  data: ["데이터", "Data"],
  sound: ["오디오", "Audio"],
  life: ["일상·여행", "Everyday"],
  write: ["글·연구", "Writing"],
};
export const modes = {
  file: ["단일 HTML", "Single HTML"],
  web: ["웹 서비스", "Web service"],
  local: ["로컬 도구", "Local tool"],
  desktop: ["Windows 앱", "Windows app"],
  site: ["정적 사이트", "Static site"],
};
const project = (repo, area, mode, stack, name, intro, start, limits) => ({
  repo,
  area,
  mode,
  tags: stack.split("|"),
  name,
  intro,
  start,
  limits,
});
export const projects = [
  project(
    "learnGit1",
    "learn",
    "file",
    "Git|React|TypeScript|Node.js",
    ["갈피", "Galpi"],
    [
      "어느 파일이 다음 커밋에 들어갈까요? 16개 수업에서 Git 이력이 만들어지는 과정을 살펴보세요.",
      "See what goes into your next commit as you work through 16 hands-on Git lessons.",
    ],
    [
      "첫 수업에서 코드와 안내 문서 중 코드만 골라 커밋하세요. 실습 이력을 번들로 내보내면 실제 Git으로 열 수 있습니다.",
      "Stage just the code in the first lesson, commit it and export a bundle you can clone with Git.",
    ],
    [
      "명령은 예제 저장소에서 모의로 실행합니다. 진행 기록은 파일로 백업할 수 있습니다.",
      "Commands run in a simulator. Export your progress to keep a copy.",
    ],
  ),
  project(
    "civic-atlas",
    "systems",
    "web",
    "Java|Spring Boot|H2|Maven",
    ["Civic Atlas", "Civic Atlas"],
    [
      "서울 도심의 시설 민원을 지도에 접수하고 비슷한 사례를 참고해 담당 팀과 기한을 정합니다.",
      "Log a street issue on a map of Seoul, review similar cases and assign a team and due date.",
    ],
    [
      "JDK 17과 Maven으로 mvn clean verify를 실행한 뒤 java -jar target/civic-atlas-1.6.0.war로 시작하세요. 지도에서 가상 신고를 골라 배정 이력을 남겨 보세요.",
      "Run mvn clean verify with JDK 17 and Maven, then java -jar target/civic-atlas-1.6.0.war. Assign a sample case and check its history.",
    ],
    [
      "서울광장과 청계광장 주변의 가상 신고를 사용하는 단일 운영실 예제입니다.",
      "The demo uses fictional reports around Seoul Plaza and Cheonggye Plaza for a single operations desk.",
    ],
  ),
  project(
    "Steamlit-Test",
    "data",
    "file",
    "CSV|Streamlit|React|Python",
    ["차림", "Charim"],
    [
      "CSV에 지표와 차트를 더해 바로 읽는 HTML 보고서와 다음 달에 재사용할 Streamlit 앱을 만듭니다.",
      "Turn a CSV into a report for readers and a reusable Streamlit app for the next reporting cycle.",
    ],
    [
      "책방 예제에서 지점을 바꾸고 매출을 비교하세요. 원하는 열과 행을 골라 내보내기 직전에 다시 확인할 수 있습니다.",
      "Filter the bookshop example by branch, compare sales and check the chosen rows and columns before export.",
    ],
    [
      "내보낸 파일에 실제 값이 포함됩니다. 공유 전 숨긴 열과 민감한 값이 없는지 확인하세요.",
      "Exports carry data. Review columns and values for sensitive information before sharing.",
    ],
  ),
  project(
    "k8s-network-simulation",
    "systems",
    "local",
    "Java|Spring Boot|Grafana|Prometheus",
    ["길목", "Gilmok"],
    [
      "두 경로를 공유하는 가상 노드의 대기 시간과 프레임 손실을 세 정책으로 비교합니다.",
      "Compare queue delays and dropped frames across three policies on a two-path network.",
    ],
    [
      "JDK 17 이상과 Maven으로 mvn -f backend/pom.xml clean verify를 실행한 뒤 java -jar backend/target/gilmok-1.0.0.jar를 실행하세요. 한쪽 경로가 끊기는 시점의 대기열을 비교해 보세요.",
      "With JDK 17 and Maven run mvn -f backend/pom.xml clean verify followed by java -jar backend/target/gilmok-1.0.0.jar. Inspect the queues during an outage.",
    ],
    [
      "최대 1,024개 노드를 계산하는 모형입니다. 실제 장비에 트래픽을 보내지 않습니다.",
      "The simulation supports up to 1,024 virtual nodes and sends no traffic to real equipment.",
    ],
  ),
  project(
    "Random-Receipy",
    "life",
    "file",
    "React|TypeScript|Vite",
    ["한그릇", "Hangeureut"],
    [
      "냉장고에 남은 재료를 검색해 식단을 짜고 인원수에 맞춰 일주일 치 장보기를 정리합니다.",
      "Find recipes for ingredients you have, plan the week and scale a shopping list to your servings.",
    ],
    [
      "‘계란, 밥, 김치’로 검색해 김치볶음밥을 3인분으로 바꾸세요. 집에 있는 재료를 표시하면 장보기에서 빠집니다.",
      "Search for 계란, 밥, 김치 and set the fried rice to three servings. Mark items in your pantry to remove them from the list.",
    ],
    [
      "기본 메뉴 24개가 있습니다. 찜과 식단은 브라우저에 보관하므로 기기를 바꾸기 전에 백업하세요.",
      "Includes 24 recipes. Export a backup of favorites and meals before changing browsers.",
    ],
  ),
  project(
    "ai-paper-reviews",
    "write",
    "file",
    "PDF.js|BibTeX|RIS|Node.js",
    ["밑줄", "Mitjul"],
    [
      "논문에서 메모의 근거가 된 문장과 쪽을 다시 찾고, 두 판본과 인용 정보를 대조합니다.",
      "Return to the exact sentence behind a note, compare PDF editions and export citations.",
    ],
    [
      "예시 리뷰를 열어 연구 질문과 근거를 읽어 보세요. 내 PDF에서는 문장을 선택해 쪽 번호와 함께 메모로 남길 수 있습니다.",
      "Open the sample review, then select a sentence in your own PDF and save it with its page number.",
    ],
    [
      "문자 인식 기능은 없습니다. 스캔본은 쪽과 메모를 직접 기록하세요. 원문 공유 권한도 확인하세요.",
      "Scanned pages require manual notes. Check permissions before sharing excerpts.",
    ],
  ),
  project(
    "Ensemble_creation",
    "sound",
    "file",
    "Web Audio|JavaScript|MIDI|WAV",
    ["한바탕", "Hanbatang"],
    [
      "여섯 국악기로 두 마디를 만들고 직접 녹음한 소리를 겹쳐 WAV와 MIDI로 내보냅니다.",
      "Compose two bars with six synthesized Korean instruments and mix in a recording.",
    ],
    [
      "장구 칸을 눌러 박자를 바꾸고 A마디를 B로 복사하세요. 이어폰을 연결하면 반주에 맞춰 30초까지 녹음할 수 있습니다.",
      "Change the janggu pattern and copy bar A to B. Use headphones to record up to 30 seconds over it.",
    ],
    [
      "마이크를 쓸 수 없다면 WAV를 불러오세요. MIDI에는 녹음이 빠집니다. 녹음 포함 저장은 선택 사항입니다.",
      "Import a WAV if mic access is blocked. MIDI omits recordings. Including audio in a project file is optional.",
    ],
  ),
  project(
    "Deploy22",
    "work",
    "web",
    "Python|Django|PostgreSQL|SQLite",
    ["의논", "Uinon"],
    [
      "회의에서 나온 제안을 연결하고 후보를 추려 투표한 뒤 결정과 후속 작업을 회의록으로 남깁니다.",
      "Connect related ideas, shortlist proposals, vote and record decisions with next steps.",
    ],
    [
      "Python 3.12 가상 환경에 고정 패키지를 설치하고 python serve.py --init으로 시작합니다. 제안 두 개를 올려 동점일 때의 결정을 기록해 보세요.",
      "Install pinned packages in a Python 3.12 environment, run python serve.py --init and try a tied vote with two proposals.",
    ],
    [
      "로컬 모드에서 먼저 사용하세요. 다른 사람을 초대할 운영 서버에는 별도 주소와 보안 설정이 필요합니다.",
      "Start locally. A shared deployment needs a configured host and production settings.",
    ],
  ),
  project(
    "k8s_t",
    "systems",
    "file",
    "Kubernetes|HPA|JavaScript|FastAPI",
    ["스케일노트", "Scale Note"],
    [
      "같은 CPU 수요에서 두 자동 확장 정책이 얼마나 빨리 따라잡는지 15초 단위로 확인합니다.",
      "Compare how two autoscaling policies respond to the same CPU demand in 15-second steps.",
    ],
    [
      "점심 피크 예제에서 목표 사용률과 준비 시간을 바꿔 부족 시간과 복제본 수가 달라지는 시점을 찾으세요.",
      "Adjust target utilization and startup time in the lunch rush example. Find when the replica counts diverge.",
    ],
    [
      "계산은 가정에 기반합니다. 실제 클러스터에 접속하지 않으며 YAML은 예제 전용입니다.",
      "A local model with explicit assumptions. The YAML targets the example app only.",
    ],
  ),
  project(
    "ScheduleSmart",
    "work",
    "web",
    "FastAPI|PostgreSQL|Docker|iCalendar",
    ["ScheduleSmart", "ScheduleSmart"],
    [
      "가능한 시간만 공개하고 예약을 승인하거나 시간을 조정합니다. 방문자는 계정 없이 신청합니다.",
      "Publish available slots and approve, reschedule or cancel bookings without visitor accounts.",
    ],
    [
      "Docker Compose 2.24 이상에서 docker compose -f docker/docker-compose.yml up -d --build --wait를 실행하세요. 주최자로 시간을 열고 다른 브라우저에서 신청해 보세요.",
      "With Docker Compose 2.24 or newer run docker compose -f docker/docker-compose.yml up -d --build --wait. Offer a slot and request it in another browser.",
    ],
    [
      "주최자가 승인해야 예약이 확정됩니다. Google 캘린더 연결은 선택할 수 있습니다.",
      "A request needs host approval. Google Calendar is optional.",
    ],
  ),
  project(
    "PCCP",
    "learn",
    "file",
    "Python|WebAssembly|Pyodide",
    ["한칸", "Hankan"],
    [
      "지도와 구간을 직접 고치며 잘못된 풀이가 틀리는 가장 작은 반례를 찾아봅니다.",
      "Edit maps and intervals to find a small input that breaks a flawed solution.",
    ],
    [
      "미로에서 벽 하나를 바꿔 정답과 오답의 이동 경로를 비교하세요. 반례를 더 줄인 뒤 Python 테스트를 저장할 수 있습니다.",
      "Change one wall, compare the routes and shrink the failing input. Save it as a Python test.",
    ],
    [
      "9개 함수와 18개 도전용 오류가 있습니다. 직접 작성했거나 신뢰하는 코드만 실행하세요.",
      "Nine functions and 18 deliberate mistakes. Run only code you wrote or trust.",
    ],
  ),
  project(
    "receipt-expense-tracker",
    "work",
    "local",
    "Python|Tesseract|SQLite|OCR",
    ["정산 노트", "Receipt Notes"],
    [
      "영수증의 한글과 숫자를 읽어 지출대장에 빠진 증빙과 중복된 거래를 찾습니다.",
      "Match receipts against a ledger to find missing evidence and duplicate expenses.",
    ],
    [
      "Linux에서 uv를 준비하고 ./setup_review.sh 다음에 .venv/bin/python review_app.py를 실행하세요. 가상 영수증의 8,000원을 확인해 보세요.",
      "On Linux with uv, run ./setup_review.sh followed by .venv/bin/python review_app.py. Review the sample receipt for ₩8,000.",
    ],
    [
      "OCR 결과는 원본과 대조하세요. 체험 기록도 저장되므로 실자료와 보관 위치를 구분하세요.",
      "Check OCR against the original. Use a separate folder for sample receipts since reviews are saved.",
    ],
  ),
  project(
    "vibe-coding-hackton2",
    "life",
    "file",
    "JavaScript|SVG|iCalendar",
    ["바다약속", "Bada Busan"],
    [
      "부산 해변 여덟 곳에서 갈 곳을 고르고 동행자와 나눌 시간표, 초대장과 경비를 정리합니다.",
      "Plan a day at eight Busan beaches with a shared itinerary, invitations and split expenses.",
    ],
    [
      "한 날짜에 두 장소를 더해 시간이 겹치는지 확인하세요. 친구에게 보낼 초대장과 달력 파일을 따로 받습니다.",
      "Add two places on one day, check for overlaps and export an invitation and calendar file.",
    ],
    [
      "참석 답변은 직접 기록합니다. 일정과 이용 가능 여부는 방문 전에 별도로 확인하세요.",
      "Enter RSVPs manually. Confirm event times and access before visiting.",
    ],
  ),
  project(
    "voicepad",
    "sound",
    "desktop",
    "Python|Whisper|Windows|SRT",
    ["Voicepad", "Voicepad"],
    [
      "음성이나 영상을 자막으로 옮기고, 다시 들으며 시간과 내용을 고쳐 SRT와 WebVTT로 저장합니다.",
      "Transcribe audio or video, adjust timings while listening and save SRT or WebVTT captions.",
    ],
    [
      "Windows에서 문서에 따라 의존성을 설치한 뒤 python codex_dictation.py --studio로 시작하세요. example-captions.json으로 편집부터 해볼 수 있습니다.",
      "Install the Windows dependencies and start python codex_dictation.py --studio. Open example-captions.json to try the editor.",
    ],
    [
      "시험판입니다. 로컬 전사는 모델을 먼저 받아야 합니다. 음성과 자막을 공유하기 전에 권한과 내용을 확인하세요.",
      "Beta. Local transcription requires a model download. Check rights and text before sharing recordings.",
    ],
  ),
  project(
    "PingBoard",
    "systems",
    "web",
    "Java|Spring Boot|JPA|Gradle",
    ["PingBoard", "PingBoard"],
    [
      "서비스 점검에서 연이어 실패한 요청을 한 사건으로 묶고, 인수인계 메모부터 복구까지 추적합니다.",
      "Group failed checks into incidents and follow each one from a handover note to recovery.",
    ],
    [
      "Java 21에서 bash start.sh 또는 Windows용 Start-PingBoard.ps1을 실행하세요. 기본 제공되는 자체 상태 주소를 등록해 첫 기록을 확인하세요.",
      "With Java 21, run bash start.sh or Start-PingBoard.ps1 on Windows. Register the built-in health endpoint for your first check.",
    ],
    [
      "허가받은 주소만 등록하세요. 최근 24시간의 점검 성공률은 가동 시간 보장 수치가 아닙니다.",
      "Use authorized targets only. The 24-hour success rate covers completed checks.",
    ],
  ),
  project(
    "os-make",
    "write",
    "file",
    "Markdown|IndexedDB|RSS|JavaScript",
    ["여백", "Yeobaek"],
    [
      "마크다운으로 쓴 글과 사진에서 공개할 것만 추려 통째로 옮길 수 있는 블로그를 만듭니다.",
      "Write in Markdown and publish just the posts and photos you select as a portable blog.",
    ],
    [
      "예제 글의 표지를 바꾸고 첫 글만 골라 HTML로 내보내세요. 정적 사이트 묶음에는 RSS와 사이트맵도 넣을 수 있습니다.",
      "Change a cover and export just the first sample post to HTML. A static site archive can include a feed and sitemap.",
    ],
    [
      "브라우저 저장 기록과 공개용 파일은 다릅니다. 초안까지 보관하려면 개인 백업을 별도로 받으세요.",
      "A public export leaves drafts behind. Download a private backup to retain editing history.",
    ],
  ),
  project(
    "Algorithm-Challenge",
    "learn",
    "file",
    "Python|CodeMirror|Pyodide|WebAssembly",
    ["풀잎", "Pulip"],
    [
      "129개 알고리즘 문제를 Python으로 풀고, 막힌 지점을 기록한 뒤 며칠 후 다시 도전합니다.",
      "Work through 129 Python problems, note what held you back and schedule a second attempt.",
    ],
    [
      "문제 하나를 골라 에디터에서 직접 작성하고 예제와 출력을 비교하세요. 연습을 마치면 힌트와 내 풀이를 함께 복습할 수 있습니다.",
      "Write a solution, compare its output with the examples and revisit the hints alongside your draft.",
    ],
    [
      "486개 연습 사례로 확인합니다. 공식 제출은 원문에서 진행하고 신뢰하는 코드만 실행하세요.",
      "The 486 practice cases are local. Use the original platforms for official submissions and run only trusted code.",
    ],
  ),
  project(
    "lol_data_analyze",
    "data",
    "local",
    "Python|Streamlit|CSV",
    ["사이드뷰", "Sideview"],
    [
      "두 팀이 만났을 때 진영, 패치, 시야와 초반 격차에 따라 결과가 어떻게 달라졌는지 살핍니다.",
      "Compare two teams by side, patch, vision and early leads, including their head-to-head record.",
    ],
    [
      'Python 3.11 이상에서 python3 -m sideview --teams "Orbit Blue" "Amber Fox" --output first-report를 실행하고 생성된 HTML을 여세요.',
      'With Python 3.11 or newer run python3 -m sideview --teams "Orbit Blue" "Amber Fox" --output first-report and open the HTML.',
    ],
    [
      "예시 두 팀은 가상입니다. 실제 경기 자료를 사용할 때는 표본 수와 누락된 지표를 함께 확인하세요.",
      "The example teams are fictional. Check sample sizes and missing fields when working with real matches.",
    ],
  ),
  project(
    "exp",
    "work",
    "local",
    "Python|Ollama|WebVTT|SRT",
    ["회의첩", "Meeting Book"],
    [
      "회의록의 각 결정에 근거 발언을 연결하고 담당자와 기한을 한꺼번에 검토합니다.",
      "Trace decisions to individual remarks and review owners and due dates in a draft of the minutes.",
    ],
    [
      "meeting-summary-tool 폴더에서 Python 3.11 이상의 가상 환경에 패키지를 설치하고 python -m meeting_summary_tool --serve를 실행합니다. 예제 초안의 발언을 눌러 보세요.",
      "Install the package from meeting-summary-tool in a Python 3.11+ environment, run python -m meeting_summary_tool --serve and follow a remark in the sample draft.",
    ],
    [
      "주소에 개인용 접속 정보가 들어 있습니다. 같은 기기에서만 사용하고 공유 전 발언과 담당자를 확인하세요.",
      "The local URL includes an access token. Keep it on the same device and verify attribution before sharing minutes.",
    ],
  ),
  project(
    "k8s-orchestrator",
    "systems",
    "local",
    "Kubernetes|FastAPI|Python|YAML",
    ["나루", "Naru"],
    [
      "하나의 네임스페이스에서 배포 설정을 비교하고 규모를 조절한 뒤 변경 이력을 검토합니다.",
      "Review a deployment diff, adjust replica counts and inspect the history in one Kubernetes namespace.",
    ],
    [
      "Python 3.12에 의존성을 설치한 뒤 python -m app으로 실행하세요. 연습 공간에서 image-resizer의 복제본을 3개로 늘리고 이전 설정으로 돌려 보세요.",
      "Install the Python 3.12 dependencies and run python -m app. Scale image-resizer to three replicas in the sandbox, then restore it.",
    ],
    [
      "기본 연습은 모의 상태만 바꿉니다. 실제 클러스터 연동은 권한과 대상 범위를 별도로 설정해야 합니다.",
      "The sandbox changes simulated state only. Live use requires separate scope and permission settings.",
    ],
  ),
  project(
    "web_term",
    "life",
    "web",
    "Node.js|MySQL|Express|iCalendar",
    ["캠퍼스 플래너", "Campus Planner"],
    [
      "강의가 겹치는 시간을 찾고 이번 주 과제와 반복 마감을 학기별로 한곳에서 관리합니다.",
      "Spot timetable conflicts and keep this week’s assignments and recurring deadlines together by semester.",
    ],
    [
      "Node.js 22와 Docker에서 npm run setup을 실행하고 docker compose up --build -d --wait로 시작합니다. 강의와 과제를 하나씩 넣고 달력으로 옮겨 보세요.",
      "With Node.js 22 and Docker, run npm run setup and docker compose up --build -d --wait. Add a class and a deadline, then export the calendar.",
    ],
    [
      "시간대와 학기를 먼저 확인하세요. 다른 곳으로 옮기기 전에 학기별 백업을 받아 두세요.",
      "Check your time zone and semester. Export a semester backup before moving data.",
    ],
  ),
  project(
    "Ensemble_creation2",
    "sound",
    "local",
    "Python|NumPy|Flask|MIDI",
    ["소리이음", "Sorieum"],
    [
      "한 줄 가락이나 박수에서 음표와 리듬을 읽고 일곱 악기의 반주를 붙여 트랙별로 저장합니다.",
      "Extract notes or beats from humming or claps, add a seven-part arrangement and export separate tracks.",
    ],
    [
      "Python 3.12 가상 환경에서 의존성을 설치하고 python app.py로 시작하세요. 리듬 예제의 타점 하나를 옮기고 원음과 합주를 비교합니다.",
      "Install dependencies in a Python 3.12 environment and run python app.py. Move one beat in the rhythm demo and compare the mix with the original.",
    ],
    [
      "겹치지 않는 선율이나 리듬을 사용하세요. 음높이는 추정값이며 녹음은 30초까지 지원합니다.",
      "Use an isolated melody or rhythm of up to 30 seconds. Review the estimated pitches.",
    ],
  ),
  project(
    "Data_Mining",
    "learn",
    "file",
    "Apriori|LOF|JavaScript|Node.js",
    ["셈터", "Semteo"],
    [
      "장바구니 규칙, 이상치, 추천, 어텐션을 직접 계산하며 어떤 자료가 결과에 영향을 줬는지 찾습니다.",
      "Trace association rules, outliers, recommendations and attention weights back to their inputs.",
    ],
    [
      "장바구니 예제의 최소 지지도를 바꾸고 규칙을 뒷받침하는 거래를 확인해 보세요. 네 주제에 복습 문제 40개가 있습니다.",
      "Adjust minimum support in the basket example and inspect the matching transactions. Review with 40 questions across four topics.",
    ],
    [
      "계산 과정을 학습하는 소규모 실험용입니다. 방법별 입력 한도와 동점 처리 규칙을 확인하세요.",
      "Designed for small learning exercises. Each method documents its input bounds and tie rules.",
    ],
  ),
  project(
    "shortenURL",
    "work",
    "web",
    "FastAPI|SQLite|Python|SVG",
    ["liinc", "liinc"],
    [
      "한 번 인쇄한 QR 코드를 다시 쓰도록 목적지를 바꾸고 행사가 끝나면 단축 링크를 닫습니다.",
      "Retarget a printed QR code and expire its short link after the event.",
    ],
    [
      "Docker Compose에서 web 이미지를 빌드하고 docker compose run --rm web python admin.py setup으로 운영자를 등록한 다음 서비스를 시작하세요.",
      "Build the web image in Docker Compose, run docker compose run --rm web python admin.py setup to configure the operator and start the service.",
    ],
    [
      "운영자 한 명을 위한 도구입니다. 인쇄 전 공개 주소와 이동 목적지를 직접 대조하세요.",
      "A single-operator service. Verify the public base URL and destination before printing.",
    ],
  ),
  project(
    "expert-bassoon-",
    "data",
    "file",
    "Python|CSV|JavaScript|Jupyter",
    ["해마다", "Haemada"],
    [
      "연도별 인구 자료에서 빠진 값과 중복을 확인하고, 선택한 지역의 변화만 따로 공유합니다.",
      "Check annual population data for gaps and duplicates and share a selected set of regions.",
    ],
    [
      "아틀란티스 예시에서 지역을 골라 증감을 비교하세요. 같은 조건이 이어진다고 가정한 결과를 실제 관측과 나란히 볼 수 있습니다.",
      "Compare regions in the Atlantis sample. Try a scenario and view it alongside the original observations.",
    ],
    [
      "아틀란티스는 가상 자료입니다. 가정 실험을 실제 인구 예측과 구분해 읽으세요.",
      "Atlantis is fictional. A scenario illustrates assumptions and does not forecast real populations.",
    ],
  ),
  project(
    "PHJ2000.github.io",
    "write",
    "site",
    "Jekyll|Java|SQL|Ruby",
    ["박재홍의 개발 노트", "Developer Notes"],
    [
      "예약 경쟁부터 Java 연산자까지, 공개 코드에서 만난 문제를 작은 실험 여섯 편으로 풀어봅니다.",
      "Explore six interactive notes on issues ranging from concurrent bookings to Java operators.",
    ],
    [
      "Ruby와 Bundler에서 bundle install 다음에 bundle exec jekyll serve --host 127.0.0.1을 실행하세요. 예약 실습의 두 요청 순서를 바꿔 보세요.",
      "With Ruby and Bundler run bundle install followed by bundle exec jekyll serve --host 127.0.0.1. Reorder two requests in the bookings exercise.",
    ],
    [
      "브라우저 실습은 모형입니다. 실제 검증 코드와 측정 조건은 각 글 끝의 원문으로 연결됩니다.",
      "The exercises simulate behavior. Follow the links in each note to the tests and measurement conditions.",
    ],
  ),
  project(
    "voice_temp",
    "sound",
    "web",
    "Next.js|TypeScript|WebRTC|Web Audio",
    ["말마루", "Malmaru"],
    [
      "면접이나 발표 답변에서 길게 쉰 구간을 찾고 같은 질문에 다시 답해 두 녹음을 비교합니다.",
      "Find pauses in a practice answer and compare two recordings of the same interview question.",
    ],
    [
      "Node.js 22에서 npm ci --ignore-scripts, npm run build, npm start 순으로 실행하세요. 12개 문항에서 하나를 골라 원고부터 써 보세요.",
      "With Node.js 22 run npm ci --ignore-scripts, npm run build and npm start. Pick one of 12 prompts and draft an answer.",
    ],
    [
      "마이크 없이 원고로 연습할 수 있습니다. 외부 실시간 대화에는 별도 설정과 동의가 필요합니다.",
      "Text practice works without a mic. Online voice conversations require separate setup and consent.",
    ],
  ),
  project(
    "learnGit2",
    "learn",
    "file",
    "Git|Python|JavaScript",
    ["잇기", "Itgi"],
    [
      "두 브랜치에서 다르게 편집한 파일을 한 줄씩 대조하고, 충돌을 푼 결과를 실제 Git으로 확인합니다.",
      "Resolve conflicting edits line by line, then verify the result in a real Git exercise.",
    ],
    [
      "hello.py에서 공통 조상과 양쪽 변경을 비교해 최종 코드를 만드세요. 파일 삭제와 이름 변경을 포함해 15개 수업이 있습니다.",
      "Start with the common ancestor of hello.py and combine both edits. The 15 labs include deletions and renames.",
    ],
    [
      "기본 실습은 브라우저 안에서 진행합니다. 터미널 검사는 별도로 만든 연습 폴더에서 수행하세요.",
      "The browser exercises are self-contained. Use a fresh practice directory for terminal checks.",
    ],
  ),
  project(
    "wave",
    "life",
    "web",
    "React|Vite|Node.js|JavaScript",
    ["웨이브 부산", "Wave Busan"],
    [
      "부산 해변 여덟 곳에서 교통과 편의시설, 시간대별 예보를 비교해 방문할 곳을 고릅니다.",
      "Compare transit, facilities and hourly forecasts to choose among eight Busan beaches.",
    ],
    [
      "Node.js 22.13 이상에서 npm ci, npm run build, npm start 순으로 실행하세요. 관심 있는 해변을 세 곳까지 골라 비교표를 만드세요.",
      "With Node.js 22.13+ run npm ci, npm run build and npm start. Choose up to three beaches for a side-by-side view.",
    ],
    [
      "기상 정보에는 지연과 누락이 있습니다. 입수 가능 여부와 통제 상황은 현장과 공식 안내에서 확인하세요.",
      "Forecasts may be delayed or unavailable. Check on-site and official notices for closures and swimming conditions.",
    ],
  ),
  project(
    "test",
    "systems",
    "file",
    "C17|WebAssembly|UNIX|UTF-8",
    ["여울", "Yeoul"],
    [
      "파이프를 통과하는 바이트와 시간을 재고, 파일의 줄 끝과 UTF-8이 끊어지는 지점을 찾습니다.",
      "Measure bytes moving through a pipe, inspect line endings and locate incomplete UTF-8 sequences.",
    ],
    [
      "브라우저 실습에서 같은 문자열을 작은 블록으로 잘라 보세요. 실제 파이프 측정은 UNIX 환경에서 make로 만든 yeoul을 사용합니다.",
      "Split text into small blocks in the browser. For live pipes, build the yeoul command on UNIX with make.",
    ],
    [
      "브라우저에서는 로컬 파일과 측정 보고서를 읽습니다. 실제 파이프와 브라우저의 속도는 직접 비교할 수 없습니다.",
      "The browser reads files and saved reports. Browser timing and native pipe measurements use different environments.",
    ],
  ),
  project(
    "temp_chatbot",
    "work",
    "web",
    "React|Express|SQLite|Node.js",
    ["답장", "Dapjang"],
    [
      "도움말 검색과 채팅 위젯으로 질문을 받고, 별도 조회 코드로 고객에게 답변을 전달합니다.",
      "Give visitors a searchable help center, an embedded support widget and a private way to follow up.",
    ],
    [
      "Node.js 24에서 npm ci --ignore-scripts, npm run build, npm run admin, npm start 순으로 실행하세요. 운영 키를 보관한 다음 두 채널을 전환해 보세요.",
      "With Node.js 24 run npm ci --ignore-scripts, npm run build, npm run admin and npm start. Save the operator key and try the two channels.",
    ],
    [
      "조회 코드를 아는 사람은 문의를 볼 수 있습니다. AI 연결은 별도 설정이며 기본 검색에는 필요하지 않습니다.",
      "Anyone holding the lookup code can see its thread. Search works without the optional AI service.",
    ],
  ),
  project(
    "LOL_Data_Analysis",
    "data",
    "file",
    "CSV|JavaScript|Web Worker|Jupyter",
    ["픽노트", "PickNote"],
    [
      "두 시즌의 선택과 금지, 승률과 맞대결을 비교하고 특정 선택을 뺀 뒤 15분 우위를 다시 계산합니다.",
      "Compare picks, bans, wins and matchups across two splits and recompute early leads without one pick.",
    ],
    [
      "가상 리그에서 미드만 선택한 뒤 한 챔피언을 제외해 보세요. 실제 경기 CSV는 128 MiB까지 읽을 수 있습니다.",
      "Select the mid lane in the sample league, then omit one champion. Import your own match CSV of up to 128 MiB.",
    ],
    [
      "처음 열리는 자료는 가상 경기입니다. 누락된 골드 기록은 우위 계산에서 제외합니다.",
      "Examples are synthetic. Missing gold records are excluded from the lead calculation.",
    ],
  ),
  project(
    "notes_cli",
    "write",
    "local",
    "Node.js|Markdown|YAML|CLI",
    ["매듭", "Maedeup"],
    [
      "마크다운 노트 사이의 끊긴 연결과 빠진 첨부를 찾고, 고칠 파일만 골라 변경 전후를 비교합니다.",
      "Find broken links and missing attachments across Markdown notes. Review a diff before selecting fixes.",
    ],
    [
      "Node.js 22.12 이상에서 npm ci --ignore-scripts와 npm run build를 실행하세요. 안내서의 해안 산책 예제에서 첫 보고서를 열고 다섯 오류를 찾아보세요.",
      "With Node.js 22.12+ run npm ci --ignore-scripts and npm run build. Follow the demo in the guide and find five issues in the sample vault.",
    ],
    [
      "처음에는 보고서만 만드세요. 실제 수정 전 별도 백업을 보관하고 복원할 파일을 확인하세요.",
      "Start with a read-only report. Make a separate backup and review the paths before applying or restoring changes.",
    ],
  ),
  project(
    "cote-coach",
    "learn",
    "local",
    "Java|Python|Docker|Node.js",
    ["코테 연습실", "Cote Practice Lab"],
    [
      "Java 문제를 풀고 코드 변경과 실행 결과를 같은 시간축에서 되짚어 다음 연습 목표를 정합니다.",
      "Solve a Java problem and replay code changes alongside test results to plan a second attempt.",
    ],
    [
      "Python 3.11 이상과 Node.js 22, Docker를 준비하고 ./setup_core.sh와 ./run.sh --local-only를 차례로 실행하세요. 녹화 없이 바로 연습합니다.",
      "With Python 3.11+, Node.js 22 and Docker run ./setup_core.sh and ./run.sh --local-only for a session without recording.",
    ],
    [
      "개인 PC에서 본인 코드로 사용하세요. 전체 모드에는 선택한 화면과 음성 기록, 외부 코칭 기능이 있습니다.",
      "Use your own code on a personal computer. Full mode offers screen and audio recording and external coaching.",
    ],
  ),
  project(
    "streamlit_pairy",
    "data",
    "local",
    "Python|Streamlit|CSV",
    ["페어리", "Pairy"],
    [
      "직무별 연봉 분포가 반복 기록에 따라 얼마나 달라지는지 보고 미국 LCA 처리 이력도 살핍니다.",
      "Inspect how repeated records affect salary distributions and explore historical US LCA outcomes separately.",
    ],
    [
      "Python 3.12 환경에서 패키지를 설치하고 python -m streamlit run app.py --server.address 127.0.0.1로 실행하세요. 예시에서 집계 방식을 바꿔 보세요.",
      "Install dependencies in Python 3.12, run python -m streamlit run app.py --server.address 127.0.0.1 and change the aggregation in the sample.",
    ],
    [
      "과거 자료를 집계한 결과입니다. 개인의 연봉이나 신청 결과를 예측하지 않습니다.",
      "Historical aggregates only. No predictions about individual pay or application outcomes.",
    ],
  ),
  project(
    "KakaoPrivacy",
    "life",
    "desktop",
    "C#|Win32|Windows|.NET",
    ["KakaoPrivacy", "KakaoPrivacy"],
    [
      "Windows 카카오톡에서 친구 목록의 표시 공간을 늘리고 트레이에서 원래 배치로 되돌립니다.",
      "Expand the friends list in KakaoTalk for Windows and restore its layout from the system tray.",
    ],
    [
      "Windows 10·11과 .NET Framework 4.8에서 문서의 build.ps1로 빌드한 뒤 실행하세요. 일시정지와 10분 쉬기를 먼저 확인하세요.",
      "Build with build.ps1 on Windows 10 or 11 and .NET Framework 4.8. Try pause and the ten-minute break first.",
    ],
    [
      "비공식 미서명 시험판입니다. 앱 버전이나 화면 배율에 따라 배치가 맞지 않으면 즉시 복원하세요.",
      "An unofficial, unsigned test build. Restore the layout if it does not match your app version or display scaling.",
    ],
  ),
  project(
    "Flask",
    "work",
    "web",
    "Python|Flask|MySQL|SQLite",
    ["다온", "Daon"],
    [
      "공방과 동호회에서 회원을 초대하고 이번 주에 갱신할 이용권과 변경 내역을 관리합니다.",
      "Invite members to a workshop or club and track upcoming renewals and membership history.",
    ],
    [
      "Docker2 폴더에서 Python 3.12 의존성을 설치하고 python app.py demo를 실행하세요. 이번 주 갱신할 회원을 골라 봅니다.",
      "Install the Python 3.12 dependencies in Docker2, run python app.py demo and filter for renewals due this week.",
    ],
    [
      "연습 명부 30명은 가상입니다. 체험 모드에 실제 개인정보를 넣지 마세요.",
      "All 30 members in the demo are fictional. Keep personal data out of this mode.",
    ],
  ),
  project(
    "data_analize_python",
    "data",
    "local",
    "Python|Streamlit|CSV|ECB",
    ["결", "Gyeol"],
    [
      "날짜별 환율과 자전거 대여 기록, 유성우 관측 일지를 차트로 비교하고 집계표로 저장합니다.",
      "Chart exchange rates, bike rentals and meteor shower observations and export summary tables.",
    ],
    [
      "Python 3.11 이상에서 python3 aischoolmain.py를 실행하세요. 초기에 표시되는 유성우 예제의 날짜를 골라 시간당 관측률을 비교하세요.",
      "With Python 3.11+ run python3 aischoolmain.py and compare hourly rates in the sample meteor observations.",
    ],
    [
      "첫 화면은 가상 자료입니다. ECB 환율 조회에는 인터넷 연결이 필요합니다.",
      "The first view uses sample data. Retrieving exchange rates from the ECB needs internet access.",
    ],
  ),
  project(
    "Silver-Random-30",
    "learn",
    "web",
    "Node.js|SQLite|Docker",
    ["실랜디 30", "Solandi 30"],
    [
      "제한 시간에 한 문제를 풀고 출력을 검산한 뒤, 헷갈렸던 문제만 모아 복습합니다.",
      "Solve one timed challenge, compare your output and return to the problems that needed another try.",
    ],
    [
      "Node.js 24에서 npm run setup, npm run build, npm start 순으로 실행하세요. 내장 문제 12개 중 하나로 시작하세요.",
      "With Node.js 24 run npm run setup, npm run build and npm start. Choose one of the 12 built-in exercises.",
    ],
    [
      "내장 문제는 설치 후 오프라인에서 쓸 수 있습니다. 외부 문제 추천과 주간 순위는 선택 기능입니다.",
      "Built-in exercises work offline after installation. External problem suggestions and weekly rankings are optional.",
    ],
  ),
  project(
    "dacon-llm-starter",
    "data",
    "local",
    "Python|CSV|Docker|OpenAI",
    ["클립룸", "Cliproom"],
    [
      "같은 기사에 분류 기준 두 가지를 적용하고 예측이 달라진 문장을 찾아 검수 기록을 남깁니다.",
      "Compare two classifiers on the same articles, inspect disagreements and record review decisions.",
    ],
    [
      "Python 3.11 이상에서 의존성을 설치하고 python src/dashboard.py를 실행합니다. 예제 36건에서 ‘개선’과 ‘악화’를 번갈아 살펴보세요.",
      "Install dependencies with Python 3.11–3.14 and run python src/dashboard.py. Look at both gains and regressions in 36 sample articles.",
    ],
    [
      "예제 기사는 가상입니다. 로컬 규칙은 API 키 없이 작동합니다. 외부 분석을 켜기 전에 기사 전송 권한을 확인하세요.",
      "The examples are fictional. Local rules need no API key. Check sharing rights before using an external classifier.",
    ],
  ),
  project(
    "Deploy",
    "data",
    "local",
    "Python|Streamlit|CSV|Docker",
    ["눈금", "Nungeum"],
    [
      "주문 수량과 작업 시간처럼 두 숫자의 관계를 학습하고 남겨 둔 관측으로 오차를 평가합니다.",
      "Fit a line to two columns such as order quantity and print time. Check its error on held-out rows.",
    ],
    [
      "Python 3.12에서 의존성을 설치하고 python -m streamlit run app.py로 시작하세요. 인쇄 예제로 검증한 뒤 오프라인 계산기를 저장해 보세요.",
      "Install the Python 3.12 dependencies and run python -m streamlit run app.py. Test the print shop sample and export an offline calculator.",
    ],
    [
      "설명 변수 하나를 쓰는 선형 모형입니다. 관측 범위 밖의 값과 기준 오차를 함께 점검하세요.",
      "This is a one-variable linear model. Check baseline errors and flag estimates outside the observed range.",
    ],
  ),
  project(
    "portfolio",
    "write",
    "site",
    "Java|Spring Boot|PostgreSQL|PDF",
    ["백엔드 포트폴리오", "Backend Portfolio"],
    [
      "위굴과 Beach Complex에서 맡은 백엔드 작업과 오픈소스 기여를 테스트, PR과 함께 정리했습니다.",
      "Read about backend work on Wigul and Beach Complex and follow open-source fixes to their tests and pull requests.",
    ],
    [
      "저장소에서 한국어나 영어 PDF를 바로 읽을 수 있습니다. 웹판은 같은 버전의 저장소를 받아 index.html을 여세요.",
      "Read the Korean or English PDF on GitHub. For the interactive edition, download this revision and open index.html.",
    ],
    [
      "2026년 12월 12일 한국 시각까지의 공개 PR을 집계했습니다. 실제 서비스 상태는 달라질 수 있습니다.",
      "The public PR snapshot ends on 12 December 2026 in Seoul. Live service status may change.",
    ],
  ),
];
