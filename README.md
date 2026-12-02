# 룰렛 배팅 매니저 PWA

## 포함 파일
- `index.html`: 앱 화면
- `manifest.webmanifest`: 홈 화면 설치 및 앱 표시 설정
- `sw.js`: 오프라인 캐시
- `icons/`: 192px / 512px 앱 아이콘

## 배포 방법 (간단한 방법: GitHub Pages)
1. GitHub 계정에 새 저장소(repository)를 만듭니다.
2. 이 폴더 안의 모든 파일과 `icons` 폴더를 저장소 최상위(root)에 업로드합니다.
3. 저장소 Settings → Pages → Deploy from a branch → `main` / `/(root)` 선택 후 저장합니다.
4. 생성된 `https://...github.io/.../` 주소를 안드로이드 Chrome으로 엽니다.
5. Chrome 메뉴(⋮) → `앱 설치` 또는 `홈 화면에 추가`를 누릅니다.
6. 설치 후 홈 화면 아이콘으로 실행합니다.

## 중요
- PWA 설치와 서비스 워커는 HTTPS 환경(또는 localhost)에서 동작합니다.
- 앱의 기록은 현재 브라우저의 localStorage에 저장됩니다. 브라우저 데이터 삭제, 앱 제거, 기기 변경 전에 백업/내보내기 기능을 추가하는 것이 좋습니다.
- 앱 파일을 업데이트한 뒤 캐시가 갱신되도록 `CACHE_NAME`의 버전을 올리세요.
