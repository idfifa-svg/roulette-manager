# 가상 룰렛 전략 시뮬레이터 PWA

## 포함 파일
- `index.html`: 가상 룰렛 플레이, 결과 직접 입력, 7개 전략 계산 및 기록
- `manifest.webmanifest`: 홈 화면 설치 및 앱 표시 설정
- `sw.js`: 오프라인 캐시
- `icons/`: 192px / 512px 앱 아이콘

## 주요 기능
- 미국식 룰렛 숫자 0, 00, 1~36 지원
- 자동 무작위 회전 및 숫자 직접 입력 모두 지원
- 가상 칩 잔액, 충전 및 초기화
- 저수·고수·짝수·홀수·빨강·검정 섹터별 독립 계산
- 마틴게일, 피보나치, 달랑베르, 파롤리, 오스카 그라인드, 플랫, 라부셰르 전략
- 섹터별 손익, 전체 가상 손익, 기록 취소 및 초기화

## 배포 방법 (GitHub Pages)
1. 저장소의 기존 앱 파일을 백업합니다.
2. 이 폴더의 모든 파일과 `icons` 폴더를 저장소 최상위(root)에 업로드하여 기존 파일을 교체합니다.
3. 저장소 Settings → Pages → Deploy from a branch → `main` / `/(root)` 설정을 확인합니다.
4. GitHub Pages 주소에서 앱을 열고 새 기능을 테스트합니다.

## 중요 안내
- 본 앱은 가상 칩 기반의 시뮬레이션 및 전략 연습 도구입니다. 가상 칩은 현금 가치가 없습니다.
- 앱의 기록은 브라우저 `localStorage`에 저장됩니다. 브라우저 데이터 삭제, 앱 제거, 기기 변경 전에 백업이 필요합니다.
- PWA 설치와 서비스 워커는 HTTPS 환경에서 동작합니다.
- 본 패키지는 Google Play 정책 또는 한국의 게임물 등급분류 적합성을 보장하지 않습니다. 출시 전 해당 기관에 실제 기능을 제시해 확인해야 합니다.


## v4 additions
- Strategy changes preserve prior result records; each strategy selection starts a new practice session. Strategy performance is summarized across saved records.
- Number frequency is displayed on an American roulette wheel layout (0, 00, 1–36) with count labels and frequency intensity.

## v5 additions
- Added a bottom-5 ranking for the least frequently recorded roulette numbers.
- Numbers with zero appearances are included when there is at least one recorded result; ties are ordered by the wheel layout for a stable five-number display.
- Updated the service-worker cache name to v5 so browsers fetch the new app files.
