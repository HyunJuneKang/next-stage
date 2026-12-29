# 다섯 번째 친구 · NEXT STAGE

[모험 시작](https://hyunjunekang.github.io/next-stage/) · [59초 플레이 영상](https://hyunjunekang.github.io/next-stage/demo.mp4) · [10주 기록과 근거](https://hyunjunekang.github.io/next-stage/#fieldbook) · [PC 게임 도감](https://hyunjunekang.github.io/next-stage/category/pc/) · [이번 주 AI 답변 집계](https://hyunjunekang.github.io/next-stage/question/gaming-pc-best-general-2/)

> “나도 껴도 돼?” 네 명이 게임을 정한 순간 다섯 번째 친구가 접속했다.

2026년 10월 25일~12월 27일의 [GenRank.com 한국 PC 게임 질문](https://www.genrank.com/ko-kr/q/gaming-pc-best-general-2)에서 매주 상위 다섯 게임을 가져왔습니다. 현재 PC 기본 인원을 적용하면 50자리 중 4명이 들어갈 수 있는 자리는 **35개**, 5명이 들어갈 수 있는 자리는 **10개**입니다. 5인용 열 자리는 매주 같은 Stardew Valley였습니다. 순위가 매주 바뀌어도 다섯 명에게 보이는 선택지는 같았습니다.

## 직접 확인하기

1. 첫 장면 오른쪽 아래 다섯 칸을 누르면 해당 기록의 1~5위와 인원별 탈락 이유가 열립니다. + 한 명 더를 누르면 다섯 번째 캐릭터가 합류하고 농장에 도착합니다.
2. 12월 27일 AI 답변에서 검토한 게임 27종 중 5인용은 9종입니다. 농장을 제외한 여덟 게임은 각각 어떤 길로 발견할 수 있을까요? 숨은 게임 도감에서 단서를 눌러 표시된 세 가지 행동을 따라가세요. 전체 후보는 최근 4주, 도감은 그 주에 직접 언급된 게임으로 구분합니다.
3. 도감은 27개 경로를 탐색해 그 게임의 추천 순위가 가장 높은 길을 고릅니다. 동률이면 취향 점수로 고릅니다. 1위가 아닌 게임은 실제 순위 그대로 열립니다. 발견 기록은 주마다 이 브라우저에 남습니다.
4. 12월 27일 판에서 5명으로 세 번 모두 1번을 누르면 Party Animals가 나옵니다. 친구에게 제안을 누르면 게임명, 한국 가격, Steam 주소와 같은 선택을 여는 링크가 만들어집니다. 순위와 가격 보기에서 한 명을 빼면 Helldivers 2가 1위가 됩니다. 명단과 가격은 매주 바뀔 수 있습니다.

## 휴대폰에서 플레이하기

아래는 390×844 크기의 Chrome에서 직접 실행한 화면입니다. [화면 크기별 테스트와 오류 재현](docs/verification.md)

| 한 명 더 | 숨은 게임 도감 | 친구에게 제안 |
| --- | --- | --- |
| ![4명 출발](docs/390-start.png) | ![5명 합류](docs/390-five.png) | ![도감 등록과 Steam](docs/390-end.png) |

## 자료와 화면을 확인하는 곳

- [10주 순위와 후보 계산](quest/fifth.js) · [실제 선택 경로와 도감](quest/mission.js) · [태그와 주간 게임판](quest/chapters.js)
- [첫 HTML에 들어가는 주별 순위, 인원 출처와 게임 목록](quest/fieldbook.mjs) · [페이지별 제목, 설명과 공유 그림 생성](quest/publish.mjs) · [사이트맵](https://hyunjunekang.github.io/next-stage/sitemap.xml) · [게임별 페이지 예시](https://hyunjunekang.github.io/next-stage/game/valheim/)
- [작은 화면 배치](quest/fifth.css) · [갱신 실패와 지연 안내](quest/status.js) · [API 집계](quest/sync.mjs) · [매일 검증과 배포](.github/workflows/next-stage.yml)
- 10주 공식 순위는 과거 공개 자료를 별도로 보존한 고정 표본입니다. 매주 바뀌는 도감은 API의 답변별 언급 기록에서 계산합니다. 40종 검토 목록에 없는 이름은 제외합니다. 누락된 공식 순위를 자체 계산 순위로 대체하지 않습니다.

오늘 모인 1~100명의 인원을 정하고 세 장면에서 행동을 고릅니다. 키보드 1·2·3도 사용할 수 있습니다. 결과에서 인원을 한 명씩 조절하거나 같은 번호로 다른 주를 모험해 보세요. 한 방에 들어갈 수 없는 단체에는 팀 분할안과 별도 파티 게임을 제시합니다.

## 이번 주 모험을 만드는 방법

출처 [GenRank.com · 친구랑 같이 하기 좋은 PC 게임 추천해 줘](https://www.genrank.com/ko-kr/q/gaming-pc-best-general-2) · [API 문서](https://www.genrank.com/data/api)

* 매일 한국 시간 06시 37분 GitHub Actions가 GET /api/v2/runs?language=ko&weeks=10 으로 완료된 측정 주를 확인합니다. 새 기록만 GET /api/v2/questions/gaming-pc-best-general-2/results?language=ko&week=YYYY-MM-DD 로 가져옵니다. 각 주의 responses에서 status가 ok인 답변별 entities를 대조하고, 한 답변에서 동일 게임의 별칭은 한 번만 셉니다. 답변 전문과 키는 공개하지 않습니다.
* quest/editions.json은 최근 5주를 저장합니다. 각 판은 해당 주까지 최근 4주 동안 한 번이라도 언급된 게임 중 quest/titles.json에서 인원과 특징을 검토한 40종과 교차하는 게임으로 구성합니다. 미확인 신작은 자동으로 추천하지 않습니다. 이름과 별칭 목록이 바뀌면 5주를 다시 집계합니다.
* 2026-12-27 판의 33개 중 기본 모드 4인 후보는 24개, 5인 후보는 9개입니다. 설정에 따라 인원수가 달라지는 경우 PC 서버를 8인으로 설정한 Terraria와 Project Zomboid, 커스텀 방의 Party Animals를 기준으로 삼았습니다. Goose Goose Duck은 7명부터 추천합니다. 이는 서비스의 추천 기준입니다.
* 첫 화면에서 인원 변화를 누르면 그 인원으로 1위가 바뀌는 경로를 찾아 바로 도전할 수 있습니다. 주간 비교를 누르면 두 주의 차이가 나타나는 길에 표시가 붙습니다. 각 버튼은 실제 추천 1위 기준으로 팀 분할과 인원 우선 추천을 포함합니다.
* 엔딩의 저장 버튼은 인원, 선택 번호, 서버 허용 여부, 측정일, 추천 1위 ID를 현재 브라우저의 localStorage에 기록합니다. 다음 주에 열면 같은 선택의 1위 변화를 확인하고 다시 플레이할 수 있습니다. 기록 화면에서 삭제할 수 있습니다.
* 그 주에 헬다이버즈 2와 딥 록 갤럭틱을 언급한 AI 수 합이 팰월드와 발헤임보다 크면 궤도 정거장, 아니면 바람의 군도에서 시작합니다. AI 하나가 여러 게임에 각각 기여할 수 있습니다.
* 태그별로 이 주의 게임 언급 수를 더합니다. 선택지마다 합이 가장 높은 태그에 ★이 붙고 마지막 세 선택지의 순서도 이 합으로 정합니다. 동률은 원래 순서를 유지합니다. 직접 작성한 이야기와 53종 행동 연출을 사용합니다.
* 인원을 먼저 확인합니다. 고른 태그가 게임과 일치할 때마다 단계별 1·2·3점과 일치한 ★마다 1점을 더합니다. 동점이면 해당 주 언급 수, 4주 누계, 게임 ID 순입니다. 취향이 겹치지 않으면 인원을 우선합니다. 이 계산은 자체 추천입니다.
* Behinds는 2026-10-25~12-27 공개 질문의 과거 10주 기록을 따로 보존한 분석입니다. 공식 순위는 이 기록이 있는 주에만 표기합니다. 비교 실험은 두 최신 측정 주의 선택 번호 27가지에서 팀 분할이나 취향 불일치 대안 적용 전의 1위를 비교합니다.
* 인원과 모드별 근거는 게임별 링크에 있습니다. 한국 Steam 기본판 가격은 appdetails에서 KRW 정보만 조회합니다. 가격 수집 실패 시 마지막 확인일과 가격을 유지합니다. 표지 이미지는 Steam에서 불러오고 실패하면 자체 픽셀 장면을 표시합니다. Among Us와 Lie Swatter는 별도 대안입니다.

## 실행

Node.js 22 이상과 한글 폰트가 필요합니다. 저장된 기록으로 게임을 만드는 명령은 node quest/build.mjs 입니다. site/quest.html을 브라우저로 열면 됩니다.

전체 배포본과 검증은 다음 순서로 실행합니다.

```sh
npm ci --prefix quest --ignore-scripts
node quest/build.mjs --release
node quest/validate.mjs
```

실데이터 갱신은 GitHub Actions의 GENRANK_API_KEY 비밀값 또는 로컬 .env.local의 같은 이름으로 설정하고 node quest/sync.mjs 를 실행합니다. Steam 갱신은 node quest/prices.mjs 입니다. 배포는 dist 폴더만 사용합니다. API 인증 실패, 빈 데이터, 중복 응답, 측정 주 누락 시 마지막 기록으로 다시 빌드하고 실패 안내를 표시합니다. 검증에 실패하면 새 배포를 중단하고 직전 공개판을 유지합니다. 측정일이 10일 이상 지나도 게임에 안내가 표시됩니다.

게임과 도감, 질문, 각 게임의 HTML은 빌드 시 생성합니다. 고유 canonical, 설명, 공유용 PNG, 사이트맵을 포함합니다. 원화 가격과 지원 인원은 상점 및 플레이 방식에 따라 달라질 수 있습니다.
