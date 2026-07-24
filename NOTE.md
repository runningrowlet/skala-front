# NOTE — 추가 기능 정리

---

## 1. CSS 추가 인터랙션 효과 (7개, 파일당 1개)

`css/style.css`의 `추가 실습: 페이지별 인터랙션 효과` 섹션(254~345번째 줄)

| 파일 | 추가한 효과 |
|---|---|
| index.html | 바로가기 메뉴(`nav a`) hover 시 왼쪽 강조바(`border-left`)가 나타나며 배경색이 부드럽게 전환 |
| myProfile.html | `<dt>` 단어 항목을 알약(pill) 모양 배지로 스타일링 |
| myClass.html | 표의 행(`tr`)에 마우스를 올리면 배경색이 하이라이트 |
| myHoliday.html | `<h2>` 제목이 아래에서 위로 살짝 떠오르며 나타나는 페이드인 애니메이션(`@keyframes fadeInUp`) — `h2` 태그 전체 선택자라 전 페이지 공통 적용됨 |
| myTrip.html | `.trip-card`에 마우스를 올리면 위로 떠오르고(`translateY`) 그림자가 진해지는 효과 |
| signUp.html | input/select/textarea에 포커스(클릭) 시 테두리와 은은한 그림자로 강조 (`:focus`) |
| signUpResult.html | 안내/이동 목록(`<li>`)에 기본 불릿 대신 체크마크(✔) 커스텀 불릿 |

---

## 2. 회원가입 폼 실시간 유효성 검사 (JavaScript)

`script/validate.js`

- 아이디: `/^[A-Za-z0-9]{4,15}$/` 정규식으로 4~15자 영문+숫자만 허용
- 비밀번호: 8자 이상 길이 검사
- 조건을 만족하지 못하면 `alert("유효하지 않은 아이디입니다.")` / `alert("유효하지 않은 비밀번호입니다.")`를 띄우고 `event.preventDefault()`로 폼 제출 자체를 차단

`signUp.html`의 `placeholder` 문구(예: "4~15자 영문+숫자")를 실제로 작동하는 검증 로직으로 구현함.

---

## 3. 기타 세부 개선

- **`script/upDown.js`**: `prompt()` 창에서 "취소"를 누르는 경우까지 고려해 `guess === null`이면 게임을 안전하게 종료하도록 처리함.
- **`script/realtimeInfo.js`**: 도시 이름·위도·경도 정보를 날씨 데이터와 함께 계속 보여주도록 구현함.
