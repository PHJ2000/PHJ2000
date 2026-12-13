# 프로젝트 목록 사용법 · Project index

[한국어 프로필](README.md) · [English profile](PROFILE.en.md) · [분야별 목록](PROJECTS.md) · [Project list](PROJECTS.en.md) · [단일 HTML](APPS.md) · [PR 기록](PULL_REQUESTS.md)

이 저장소는 박재홍의 공개 프로젝트와 기여 기록을 모은 정적 사이트입니다. 프로젝트가 어느 버전에서 어떻게 동작했는지 알 수 있도록 각 링크에 확인한 커밋을 고정했습니다. 저장소 기본 브랜치, 실제 서비스나 최신 릴리스는 이 화면과 다를 수 있습니다.

## 화면으로 살펴보기

1. [Projects.html](Projects.html)을 열고 **Download raw file**로 저장합니다. 내려받은 파일을 데스크톱 브라우저로 열면 이미지, 글꼴, 목록과 검색이 인터넷 없이 작동합니다. 소스와 앱을 받으려면 인터넷이 필요합니다.
2. `/`로 검색창에 이동합니다. `ㅎㄱㄹ`, `예약`, `Web Audio`처럼 여러 글자와 낱말을 넣을 수 있습니다. 검색어는 한영 설명을 모두 검사합니다. Git과 GitHub처럼 이름이 겹치면 기술 목록에서 **Git**을 고르세요.
3. 카드를 누르면 사용 예와 실행 조건이 나옵니다. 이미지를 한 번 더 눌러 확대합니다. **비교**에 세 개까지 모을 수 있습니다. 필터를 바꿔도 선택은 유지됩니다. Esc로 상세 화면을 닫습니다.
4. **목록 저장**은 현재 검색 결과를, **비교하기 → 선택한 목록 저장**은 선택한 항목을 Markdown으로 저장합니다. 인쇄물 제목을 눌러도 해당 커밋에 갈 수 있습니다. A4, 100%, 브라우저 머리글·바닥글 끄기를 권장합니다.
5. 외부 요청이나 브라우저 저장소 없이 작동합니다. 선택과 검색어는 주소에서 `#` 뒤에 남으므로 공유할 때 내용을 확인하세요. 파일 경로는 다른 기기에서 통하지 않습니다. 다른 사람에게는 Markdown으로 저장한 목록을 보내세요.

`index.html`과 `en.html`은 `assets/` 및 `previews/`와 함께 보관하면 파일로 열거나 정적 호스팅에서 사용할 수 있습니다. 언어를 바꾸어도 프로젝트와 선택 내용이 유지됩니다. JavaScript를 차단하면 두 페이지에서 모든 설명과 원본 링크를 읽을 수 있습니다.

## 명령줄로 찾기

Node.js 22.12 이상에서 아래 명령은 별도 패키지 설치 없이 실행됩니다.

```sh
node gallery/list.mjs --help
node gallery/list.mjs --tag Git
node gallery/list.mjs --mode file --en --md
node gallery/list.mjs --area data --json CSV
node gallery/list.mjs --prs JavaParser 5151
```

## 수정과 검증

[프로젝트 설명](gallery/projects.mjs)은 분류, 기술, 한영 소개, 실행 순서와 한계를 보관합니다. [버전 목록](gallery/editions.json)에는 커밋, 실제 화면의 크기와 해시, 한 파일로 여는 경우 파일 경로와 체크섬을 기록합니다. PR은 [공개 기록](gallery/merged.json)의 제목과 UTC 시각을 그대로 보관하고 표에 한국 시각으로 표시합니다. 집계에는 PHJ2000이 작성하고 병합된 PR만 포함합니다. [외부 기여의 범위](PULL_REQUESTS.md)는 두 팀 저장소와 구분합니다.

```sh
npm run build
npm ci --ignore-scripts
npm test
npx playwright install chromium firefox webkit
npm run browser
ENGINE=firefox npm run browser
ENGINE=webkit npm run browser
```

- `npm test`는 생성 결과, 공개 자료의 형식, 미리보기 무결성, 프로필 링크, 검색과 목록 내보내기를 확인합니다. 브라우저 검사는 320~1,920픽셀, 비교, 다운로드, 뒤로 가기, 로컬 저장소 차단, JavaScript 비활성화를 포함합니다. Chromium 검사에는 axe 접근성 검사도 포함됩니다. PowerShell에서는 `$env:ENGINE = 'firefox'`처럼 환경 변수를 먼저 설정하세요.
- 게시 전에 민감한 정보가 없는 예제로 화면을 만들고, 필요하면 파일별 출처와 이용 조건을 확인하세요. 공개 상태와 자료를 별도로 검증하려면 인증된 GitHub CLI가 있는 환경에서 `npm run verify`를 실행하세요. 지정 브랜치의 커밋과 공개 여부를 조회합니다. `npm run verify -- --full`은 추가로 앱 원본을 받아 크기와 SHA-256까지 확인합니다. 변경 이력과 저장소 공개 여부는 시간이 지나면 달라질 수 있습니다.
- 프로필과 목록, PR 문서, HTML과 [체크섬](SHA256SUMS.txt)은 생성 파일입니다. 설명이나 검증한 버전이 바뀌면 `npm run build`로 모두 갱신합니다. 항목 수나 대상이 바뀐다면 테스트의 기준값도 살펴보세요. 빌드는 네트워크 연결이나 원격 게시를 수행하지 않습니다.
- 단일 HTML 15개를 직접 보관하고 있으면 [파일 이름](SHA256SUMS.txt)을 맞춰 폴더에 둔 뒤 Python 3.11 이상에서 `python3 gallery/bundle.py ./apps PHJ2000-projects.zip`으로 개인용 묶음을 만들 수 있습니다. 모든 파일의 크기와 해시를 확인하고 지정된 HTML만 담습니다. 기존 ZIP은 덮어쓰지 않습니다. 개별 앱의 라이선스와 자료 사용 조건은 그대로 적용됩니다.

## 출처

미리보기는 각 버전을 예제로 실행한 화면입니다. Civic Atlas의 지도는 [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright)입니다. 포트폴리오의 기호를 함께 사용합니다. [Pretendard 1.3.9](https://github.com/orioncactus/pretendard/tree/v1.3.9)에서 사용 글자를 추출해 이름을 PHJ Type으로 바꿨으며, [OFL 1.1](assets/OFL.txt)을 동봉합니다. 글자가 추가되면 fontTools와 Brotli를 준비하고 `python3 gallery/fonts.py 경로/PretendardVariable.woff2`를 실행한 후 다시 빌드하세요.

## English

Download [Projects.html](Projects.html) using **Download raw file**, open it and choose EN. Search by task or name, choose an exact technology, compare up to three projects or save a Markdown list. Search, images and comparisons work offline. Repository and individual download links need a connection. The URL fragment keeps the current selection and search text. Share the Markdown export to avoid including local paths.

The [directory](PROJECTS.en.md) links to reviewed commits on development branches. For static hosting, keep `index.html`, `en.html`, `previews/` and `assets/` together. Both language pages have a complete fallback without JavaScript. Use the commands above to build with Node.js 22.12+, check generated files, run the browser suite or verify public revisions. No deployment is performed.
