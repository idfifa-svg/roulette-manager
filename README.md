# v36.6 — responsive localization UI

Compact localized navigation labels on narrow screens; full accessible names retained. Responsive form layouts and dynamic bottom navigation clearance. Simulation and persistence logic unchanged.

# v36.5 — data safety and simulation allocation

Wheel-specific backup filenames; 20 MiB import limit; JSON restore persists before replacing live state; Monte Carlo skips unused curve allocations. Existing storage keys and strategy rules unchanged. Browser/device testing pending.

# v34 — wheel rules audit

- Shared sector predicate for automatic operation and live play.
- Backtest derives outcomes from recorded numbers when available; original history is preserved.
- European input warning excludes 00.
- Cap semantics remain different between live and backtest; not yet unified.

# 가상 룰렛 전략 시뮬레이터 v22

## v22 수정 사항
- 자동 운용 결과 입력값을 유니코드 NFKC 정규화 후 검증해 전각 숫자 및 보이지 않는 공백 문자로 인한 입력 오류 가능성을 줄였습니다.
- 입력값이 잘못된 경우 입력란에 포커스를 돌려 바로 수정할 수 있도록 했습니다.
- 자동 운용 데이터의 A/B 전략 구조를 확인해 비정상 데이터에서 기록 처리 중단 및 안내를 표시합니다.
- 기존 v18~v21 자동 운용 데이터 저장 키 `rouletteManagerOpsV18`을 유지하고, 불러올 때 버전 필드만 v22로 갱신합니다.
- 서비스 워커 캐시 버전을 v22로 올렸습니다.

## v21 유지 기능
- 성과 기반 자금 재배분 시 A/B 가상 계정 잔액과 각 전략의 기준 배팅액을 새 배분 잔액에 맞춰 조정합니다.
- 배팅 상한이 설정된 경우 재계산된 기준 배팅액에도 상한을 적용합니다.
- 재배분 이력에 배분 비율과 변경된 기준 배팅액을 함께 기록합니다.

## 주요 기능
- 과거 플레이 기록의 전략별 재생 순위에 따른 선택적 자동 전략 교체
- 최근 자동 운용 손익에 따른 선택적 자금 재배분
- 누적 손실 한도 도달 시 자동 운용 중지
- 전략 변경 및 자금 재배분 이력과 CSV 운용 보고서
- 기존 자동 운용의 A/B 전략, 섹터, 배팅 상한, 일시정지·재개·중지 기능

## 배포 및 데이터 보존
- ZIP 안의 `roulette_pwa/` 폴더 내용물을 기존 GitHub 저장소 루트에 업로드합니다.
- 기존 저장 키 `rouletteManagerV1` 및 `rouletteManagerOpsV18`은 변경하지 않습니다.
- 기존 기록을 초기화하지 마세요. 업데이트 전 JSON 백업을 권장합니다.
- 배포 후 브라우저에서 Ctrl+Shift+R로 새로고침하세요.

## 주의
- 전략 순위와 조정은 과거 기록을 이용한 가상 시뮬레이션이며 다음 룰렛 결과나 수익을 예측하지 않습니다.
- 룰렛 각 회차는 독립적인 확률 사건입니다.


## v28
홈 대시보드, 누적 손익 그래프, 최대 낙폭, 최근 결과, 빠른 메뉴, 데스크톱 탭, 설치 이름 수정. 기존 저장 키 유지.

## v32
Six primary tabs, play/analysis/research subnavigation; existing storage keys unchanged.


## v33
Visual theme, responsive navigation labels, focus states and card styling. Existing calculation and storage logic retained. Browser/device testing pending.

## v36.5 navigation
Seven distinct inline SVG icons; no external icon requests. Existing labels, translations, simulation and storage logic unchanged.
