# 박재홍 · Backend Engineer

[English](PROFILE.en.md) · [공개 포트폴리오](https://phj2000.github.io/portfolio/) · [검토용 PDF](https://github.com/PHJ2000/portfolio/blob/9e29af241eaa688e4566627e2f77e4d5430754fa/portfolio.pdf) · [프로젝트 목록](PROJECTS.md) · [PR 기록](PULL_REQUESTS.md)

Java와 Spring으로 백엔드를 개발합니다. 같은 요청이 두 번 도착하거나 서버가 저장 도중에 멈춰도 데이터가 일관되도록 설계하고, 동시 요청과 재시작을 테스트로 확인합니다.

## 프로젝트

### [위굴](https://github.com/SaGongSa-404/404_BE) · [Google Play](https://play.google.com/store/apps/details?id=com.sa0sa.wigul)

구매 전에 예산을 확인하고 결정을 기록한 뒤 7일 후 돌아보는 소비 기록 서비스입니다. 백엔드와 배포를 맡았습니다.

| 작업 | 구현과 확인 |
| --- | --- |
| [목록 조회](https://github.com/SaGongSa-404/404_BE/pull/246) | 페이지의 게시글 ID로 투표를 일괄 조회하고 작성자와 상품을 함께 읽었습니다. 20건을 조회할 때 준비한 SQL 문 수가 투표 목록은 **44 → 4**, 내 게시글은 **24 → 5**로 줄었습니다. |
| [다시 보내기](https://github.com/SaGongSa-404/404_BE/pull/180) | 사용자와 Idempotency-Key를 묶어 같은 요청에는 이전 결과를 돌려줍니다. 별도 요청으로 같은 상품을 저장할 수 있습니다. |
| [구매 결정](https://github.com/SaGongSa-404/404_BE/pull/48) | 결정, 예산, 알림과 이력을 한 트랜잭션에 저장했습니다. 알림 저장 실패 시 전체 취소와 동시 결정 시 한 번만 차감되는지 검사했습니다. |
| [상품 수집](https://github.com/SaGongSa-404/404_BE/pull/224) | 같은 URL의 요청을 병합하고 캐시를 두었습니다. [시도 번호](https://github.com/SaGongSa-404/404_BE/pull/260)를 확인해 늦게 끝난 작업의 덮어쓰기를 막았습니다. |
| [배포](https://github.com/SaGongSa-404/404_BE/pull/174) | GCP QA 서버에서 후보 버전의 상태를 검사한 다음 Caddy로 트래픽을 전환하고 복귀하는 절차를 연습했습니다. |

### [Beach Complex](https://github.com/Beach-complex/Beach_complex)

가까운 해수욕장을 찾아 날씨와 혼잡도를 보고 예약하는 서비스입니다. 예약, 알림과 운영 환경을 구현했습니다.

| 작업 | 구현과 확인 |
| --- | --- |
| [중복 예약](https://github.com/Beach-complex/Beach_complex/pull/155) | 같은 시간에 10건을 동시에 요청하는 통합 테스트에서 **201 응답 1건, 409 응답 9건, DB 저장 1건**을 확인했습니다. |
| [인증 메일](https://github.com/Beach-complex/Beach_complex/pull/271) | 메일 작업을 DB에 보관하고 재시작과 작업자 교체를 검사했습니다. SMTP 수락 후 DB 기록에 실패하면 메일이 중복 발송될 수 있습니다. |
| [상태 수집](https://github.com/Beach-complex/Beach_complex/pull/96) | 주기적으로 수집한 혼잡도와 날씨의 관측 이력과 현재 조회 값을 따로 관리했습니다. |
| [관측과 배포](https://github.com/Beach-complex/Beach_complex/pull/243) | HTTP부터 비동기 이메일과 스케줄러까지 추적하고 Grafana에서 로그와 연결했습니다. [EC2 배포](https://github.com/Beach-complex/Beach_complex/pull/209)에는 커밋별 이미지와 상태 확인을 넣었습니다. |

## 오픈소스 기여

외부 공개 저장소 **79곳**에서 제가 작성한 PR **110건**이 병합됐습니다. 아래 네 건은 경계값과 출력 형식에 관한 수정입니다.

| 프로젝트 | 수정한 문제 |
| --- | --- |
| [JavaParser #5151](https://github.com/javaparser/javaparser/pull/5151) | 출력 중 단항 부호 두 개가 감소 연산자로 바뀌는 오류 |
| [RoaringBitmap #853](https://github.com/RoaringBitmap/RoaringBitmap/pull/853) | 값 삭제로 내부 저장 구조가 바뀌면 직렬화가 깨지는 오류 |
| [JSON Schema Validator #1291](https://github.com/networknt/json-schema-validator/pull/1291) | 큰 홀수가 부동소수점 변환 후 짝수로 판정되는 오류 |
| [datasource-proxy #135](https://github.com/jdbc-observations/datasource-proxy/pull/135) | SQL 안의 제어 문자 때문에 JSON 로그를 읽지 못하는 오류 |

[전체 PR 기록](PULL_REQUESTS.md)에는 위굴 110건과 Beach Complex 79건도 구분해 실었습니다. 집계 기준일은 2026-12-12 한국 시각입니다.

## 개인 프로젝트

[Civic Atlas](https://github.com/PHJ2000/civic-atlas/tree/16677f5f4b8f68af4487b15acf2349b8be2a4549)에서 시설 민원을 배정하고, [길목](https://github.com/PHJ2000/k8s-network-simulation/tree/cafdef5eccd46d9e070417120105d2f46d212430)에서 네트워크 대기를 비교하고, [갈피](https://github.com/PHJ2000/learnGit1/tree/805cdd240baa1953924915eaa03da6125e1cb3d7)에서 Git으로 첫 커밋을 연습할 수 있습니다.

[공개 프로젝트 42개](PROJECTS.md) · [화면으로 찾아보기](Projects.html) · [단일 HTML 15개](APPS.md)

링크는 개발 브랜치에서 확인한 버전입니다. 화면으로 찾아보려면 Projects.html에서 **Download raw file**을 눌러 파일을 저장하고 브라우저로 여세요.

## 사용 기술

- **Backend** · Java 21, Spring Boot, MVC, Security, JPA
- **Data** · PostgreSQL, PostGIS, Redis, Flyway
- **Testing** · JUnit 5, MockMvc, Testcontainers, JaCoCo
- **Delivery** · GitHub Actions, Docker, GHCR, AWS EC2, GCP VM, Caddy
- **Observability** · Micrometer Tracing, OpenTelemetry, Tempo, Loki, Alloy, Grafana
