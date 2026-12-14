# FOG & INK · 안개와 잉크

대화와 이야기를 지면으로 편집하는 브라우저 도구입니다. 타입 A·B·C·D·E, 팔레트, 본문·코멘트 편집, 정리 규칙, HTML·서식 복사를 제공합니다.

타입 D · 시네마는 작품 소개와 기본 2:3 세로 포스터를 나란히 배치합니다. 04 지면 설정의 부제목 아래에서 작품 설명문을 입력하며, 비워 두면 표시하지 않습니다. 포스터 폭과 높이는 각각 100–450px로 조절합니다. 좁은 지면에서는 소개와 포스터를 세로로 배치합니다.

타입 E · 여정 기록은 중앙 제목 → 장면 이미지 → 작품 설명문 → CHAR·USER → 모델 정보 → 챕터 기록 순서로 구성됩니다. 캐릭터 사진은 기존 크기와 정사각형(1:1)·긴 세로형(2:3) 설정을 그대로 사용합니다. 기록집 이름 글자 크기는 12–100px(기본 18px), 장면 이미지 최대 높이는 100–400px(기본 270px)로 조절합니다. 타입 D·E의 작품 설명문은 같은 입력칸을 사용하며, D는 제목 옆에, E는 장면 이미지 아래에 표시합니다. 비워 두면 숨깁니다.

## 지면 그룹

01 지면 설정 맨 위의 **지면 그룹**에서 그룹 A와 그룹 B를 고르고, 그 아래 **지면 타입**에서 A~E를 고릅니다. 그룹 A는 기존 타입 A~E이고, 그룹 B는 같은 다섯 용도를 다르게 구성한 지면입니다.

| 타입 | 그룹 B 구성 |
|---|---|
| A · 석간 신문 | 빅토리아풍 석간: 귀퉁이 상자, 굵은·가는 괘선 날짜줄, 사진(테두리 선택), 그룹 A 서체의 3단 모델 표 |
| B · 음악회 프로그램 | 앨범형 지면: PC에서는 둥근 패널 안 커버 옆에 제목·부제·재생 막대, 아래에 번호 붙은 크레딧 목록 |
| C · 개인 일지 | 이탤릭 제호와 날짜, 꽃 장식(❧), 서명으로 맺는 일기장 |
| D · 극장 플레이빌 | 작품 소개형 지면: PC에서는 포스터 옆에 제목·태그·시놉시스·크레딧, FINIS로 마무리 |
| E · 여행 일지 | DATE / PLACE / ENTRY 장부 표, 사진(테두리 선택), 로마 숫자 장 번호 |
| F · 표본 도록 (그룹 B 전용) | PLATE 번호, Fig. 1 사진 캡션, No. 카탈로그 카드(작성자·모델·프롬프트·분류) |
| G · 연극 프로그램 (그룹 B 전용) | FOR ONE NIGHT ONLY 공연 제목, Script by 크레딧, DRAMATIS PERSONÆ 아래 캐릭터 카드, ACT 장 번호 |
| H · 사건 기록부 (그룹 B 전용) | CASE No. 도장, 사건 일시·장소·작성자 칸, EXHIBIT A 사진, 모델 칸, PERSONS OF INTEREST 아래 캐릭터 카드, STATEMENT 장 번호 |
| I · 봉투 서신 (그룹 B 전용) | 항공우편 띠, 우표·소인, TO 수신인 칸, 동봉 사진, 본문 뒤 Yours faithfully 서명 |
| J · 천문 관측일지 (그룹 B 전용) | 고정 FOG & INK 원형 관측창, 별 무늬, 망원경 시야 꺾쇠 사진, CHARTED BY · LENS 기록 |

그룹 B는 입력값과 팔레트, 사진·캐릭터·본문·코멘트 설정을 그룹 A와 함께 씁니다. 그룹을 바꿔도 내용은 그대로 유지됩니다. 그룹 B의 제호·제목·사진·모델 정보·꼬리말은 `layouts-b.js`가 만들며, 아카라이브 HTML 가이드 기준(flex·grid·gap·position·overflow·opacity 미사용, table·inline-block 배치)을 따릅니다.

## GitHub Pages 배포

이 저장소를 GitHub에 올리고 **Settings → Pages → Build and deployment → Source → Deploy from a branch**를 선택하세요. Branch는 main, 폴더는 / (root)를 선택하고 Save를 누르세요. main 브랜치를 업데이트하면 자동으로 배포됩니다. 홈페이지는 https://fogandink.github.io/fog-and-ink/ 입니다.

## 수정

- index.html: 편집 화면
- style.css: 편집기 디자인
- logic.js: 지면 서식과 팔레트
- app.js: 편집 동작, 미리보기, 저장
- layouts-b.js: 그룹 B 지면 다섯 종
- export-images.js, clipboard.js: 사진·복사 처리

HTML·CSS·JavaScript만 사용하므로 별도 빌드가 필요하지 않습니다. 기능을 수정한 뒤 main 브랜치에 반영하면 GitHub Pages가 갱신됩니다.

## 초안과 이미지

초안·즐겨찾기·정리 규칙은 사용자 브라우저에 저장됩니다. 사용자가 입력한 내용은 GitHub 저장소로 보내지지 않습니다. 기존 주소에서 작업한 초안은 **초안 저장**으로 내려받아 새 주소의 **초안 불러오기**에서 복원하세요. 사용자가 제공한 초안과 사진 세 장이 기본 예시로 포함됩니다. 저장된 개인 초안이 있으면 그대로 유지되며, 기본값으로 되돌리기를 누르면 새 기본 예시로 돌아갑니다.

## 원본

이전 홈페이지: https://fog-and-ink-gazette.chatbung.chatgpt.site/

배포 설정 안내: https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages
