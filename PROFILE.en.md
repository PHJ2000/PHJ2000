# 박재홍 · Backend Engineer

[한국어](README.md) · [Portfolio](https://phj2000.github.io/portfolio/) · [Portfolio PDF](https://github.com/PHJ2000/portfolio/blob/9e29af241eaa688e4566627e2f77e4d5430754fa/portfolio-en.pdf) · [Project index](PROJECTS.en.md) · [PR index](PULL_REQUESTS.md)

I build Java and Spring backends. I use concurrent requests and restart tests to check that retries and interrupted writes leave data consistent.

## Backend projects

### [Wigul](https://github.com/SaGongSa-404/404_BE) · [Google Play](https://play.google.com/store/apps/details?id=com.sa0sa.wigul)

A spending journal with a budget check and a seven-day follow-up. I worked on the backend and deployments.

| Work | Implementation and checks |
| --- | --- |
| [List queries](https://github.com/SaGongSa-404/404_BE/pull/246) | I batched vote lookups and joined authors and products. Prepared statements for 20 items fell from **44 to 4** for voted posts and **24 to 5** for my posts. |
| [Retries](https://github.com/SaGongSa-404/404_BE/pull/180) | I scoped idempotency keys to users. A retry returns the original result while a new request can save the same item again. |
| [Purchase decisions](https://github.com/SaGongSa-404/404_BE/pull/48) | I committed decisions, budgets, reminders and history together. Tests cover rollback on reminder failure and a single debit under concurrent requests. |
| [Shopping links](https://github.com/SaGongSa-404/404_BE/pull/224) | I coalesced requests for the same URL, added a cache and checked [attempt IDs](https://github.com/SaGongSa-404/404_BE/pull/260) so stale workers cannot overwrite results. |
| [Delivery](https://github.com/SaGongSa-404/404_BE/pull/174) | I rehearsed a standby deployment on a GCP QA machine, checking the candidate before switching traffic through Caddy and switching back. |

### [Beach Complex](https://github.com/Beach-complex/Beach_complex)

A location-based service for beach conditions and bookings. I worked on reservations, notifications and infrastructure.

| Work | Implementation and checks |
| --- | --- |
| [Duplicate bookings](https://github.com/Beach-complex/Beach_complex/pull/155) | An integration test with ten concurrent requests for one slot returned **one 201, nine 409s and one stored booking**. |
| [Email recovery](https://github.com/Beach-complex/Beach_complex/pull/271) | I persisted email jobs and tested restarts and worker handoffs. A database failure after SMTP acceptance can still cause duplicate mail. |
| [Conditions](https://github.com/Beach-complex/Beach_complex/pull/96) | I separated historical observations from current weather and crowd readings. |
| [Tracing and delivery](https://github.com/Beach-complex/Beach_complex/pull/243) | I linked traces across HTTP, email and scheduled jobs to logs in Grafana. The [EC2 workflow](https://github.com/Beach-complex/Beach_complex/pull/209) uses per-commit images and health checks. |

## Open-source contributions

I authored **110 merged pull requests** across **79 external public repositories**. These four address edge cases in numeric checks, formatting and serialization.

| Project | Bug fixed |
| --- | --- |
| [JavaParser #5151](https://github.com/javaparser/javaparser/pull/5151) | Two unary minus signs printed as a decrement operator |
| [RoaringBitmap #853](https://github.com/RoaringBitmap/RoaringBitmap/pull/853) | Serialization broke after a removal replaced a bitmap container |
| [JSON Schema Validator #1291](https://github.com/networknt/json-schema-validator/pull/1291) | A large odd integer passed a multiple-of-two test after rounding |
| [datasource-proxy #135](https://github.com/jdbc-observations/datasource-proxy/pull/135) | Control characters in SQL produced invalid JSON logs |

The [full record](PULL_REQUESTS.md) lists Wigul (110) and Beach Complex (79) separately. It covers merges through 2026-12-12 in Seoul.

## Personal projects

Assign service requests in [Civic Atlas](https://github.com/PHJ2000/civic-atlas/tree/16677f5f4b8f68af4487b15acf2349b8be2a4549), compare network queues in [Gilmok](https://github.com/PHJ2000/k8s-network-simulation/tree/cafdef5eccd46d9e070417120105d2f46d212430) or practice a first commit in [Galpi](https://github.com/PHJ2000/learnGit1/tree/805cdd240baa1953924915eaa03da6125e1cb3d7).

[42 public projects](PROJECTS.en.md) · [Visual catalog](Projects.html) · [15 single-file apps](APPS.md)

The links point to reviewed development snapshots. Choose **Download raw file** on Projects.html, open it in your browser and select EN.

## Technologies

- **Backend** · Java 21, Spring Boot, MVC, Security, JPA
- **Data** · PostgreSQL, PostGIS, Redis, Flyway
- **Testing** · JUnit 5, MockMvc, Testcontainers, JaCoCo
- **Delivery** · GitHub Actions, Docker, GHCR, AWS EC2, GCP VM, Caddy
- **Observability** · Micrometer Tracing, OpenTelemetry, Tempo, Loki, Alloy, Grafana
