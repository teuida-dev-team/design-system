# 시안 그리기 (피그마 없이)

피그마 편집 권한이 없어도 디자인 시스템대로 시안을 그리는 방법이에요. 팀원과 팀원이 쓰는 Claude가 HTML로 시안을 만들고, 피그마로 옮길 때는 시안에 적힌 **부품표**를 보고 그대로 조립해요.

- 시안은 HTML 한 장으로 만들어요. Claude 아티팩트, Claude Design, 로컬 파일 어디서 열어도 똑같이 보여요.
- 피그마로 옮기는 건 디자인 시스템 담당자가 해요. 그래서 **어떤 부품·배리언트를 썼는지가 시안 안에 남아 있어야** 해요.

## 키트

| 파일 | 내용 |
|---|---|
| [`kit/teuida-kit.css`](kit/teuida-kit.css) | 화면 틀(375×812), 상태바·홈 인디케이터, 기본 부품, 텍스트 스타일. 색은 [`tokens/tokens.css`](tokens/tokens.css)를 불러와 씀 |
| [`kit/teuida-kit.js`](kit/teuida-kit.js) | 화면마다 부품표를 자동으로 붙이고, `window.teuidaMockup()`으로 시안 데이터를 돌려줌 |
| [`kit/starter.html`](kit/starter.html) | 예시 3장 (목록 고르기, 바텀시트, 확인 창). **여기서 복사해 시작해요** |

다른 곳에서 쓸 때는 사이트 주소로 불러와요.

```html
<link rel="stylesheet" href="https://teuida-dev-team.github.io/design-system/kit/teuida-kit.css">
<script src="https://teuida-dev-team.github.io/design-system/kit/teuida-kit.js" defer></script>
```

외부 파일을 못 불러오는 곳이면 두 파일 내용을 `<style>`·`<script>` 안에 그대로 붙여 넣어요. 이때 tokens.css 내용도 같이 붙여요.

## 키트에 있는 부품

| 부품 | 클래스 | 배리언트 고르는 클래스 |
|---|---|---|
| System/Status Bar iOS | `t-statusbar` | 투명 바탕 `t-clear` |
| System/Home Indicator iOS | `t-homeindicator` | |
| Navigation/Top Nav | `t-topnav` (안에 `t-left` `t-title` `t-right`) | |
| Navigation/Tab Bar | `t-tabbar` + `t-tab` | 선택된 칸 `t-on` |
| Button/Full Width | `t-btn` | `t-54` · `t-outline` · `t-secondary` · `t-white` · `t-disabled` |
| Button/Sub 38 | `t-btn-sub` | |
| Chip/Filter | `t-chip` (묶을 때 `t-chips`) | 켜짐 `t-on` |
| List/Option Item | `t-option` | 선택 `t-selected` |
| Input/Text Field | `t-field` | `t-typing` · `t-focused` · `t-completed` · `t-error` (+ 아래 `t-field-msg`) |
| Progress/Linear | `t-progress` + 안에 `<i style="width:40%">` | |
| Dialog/Basic | `t-dim` 안에 `t-dialog` | 진한 딤 `t-dim t-strong` |
| Bottom Sheet/Basic | `t-dim t-sheet-wrap` 안에 `t-sheet` | 버튼 2개 반반은 `t-row`로 묶기 |
| Toast/Basic | `t-toast` | |

- 화면 틀: `t-screen` (바탕 background-primary), 흰 바탕 화면은 `t-screen t-white`. 안쪽은 `t-body`(좌우 20), 아래 버튼 자리는 `t-bottom`.
- 글자: `t-h1`~`t-h5`, `t-s1b`·`t-s1m`·`t-s2b`… (텍스트 스타일 이름 줄임), 색은 `c-primary`·`c-secondary`·`c-highlight` 등. 전체 텍스트 스타일 클래스는 tokens.css의 `.text-*`.
- 아이콘: [`assets/icons/`](assets/icons/)의 SVG를 `<img class="t-icon">`로 넣어요. 파일 이름은 부품 이름을 소문자로 바꾼 것 (`Icon/Close 24` → `icon-close-24.svg`). 아이콘 색은 파일에 들어 있는 색 그대로예요.

## 키트에 없는 부품

[컴포넌트 목록](components.html)에 있는데 키트에 없는 부품(단어 카드, 커리큘럼, 스트릭 등)은 **직접 비슷하게 그리지 않아요.** 점선 이름 박스로 자리만 잡아요.

```html
<div class="t-slot" style="width:335px;height:220px"
     data-ds="Word Card/Basic" data-variant="state=default_volume-on" data-text="학교">
  Word Card/Basic<br>state=default_volume-on
</div>
```

- 크기는 그 부품 스펙(`ai/components/{이름}.md`)의 크기를 그대로 써요.
- 모양이 꼭 보여야 하면 부품 스펙의 그림(`components.json`의 `image`)을 박스 옆에 참고로 붙여요. 그림을 잘라 화면에 끼워 넣지는 않아요.

## 목록에 없는 게 꼭 필요하면

새 부품이 필요하면 그려도 돼요. 대신 표시를 해요.

```html
<div class="t-slot t-new" data-ds="NEW: 친구 초대 카드" data-text="…">새로 필요: 친구 초대 카드</div>
```

- `data-ds`를 `NEW:`로 시작하면 부품표에 빨갛게 표시돼요. 직접 그린 경우에도 `NEW:` 표시는 꼭 달아요.
- 색·간격은 새로 그려도 토큰으로 써요 (`var(--color-…)`, `var(--spacing-…)`).
- 보고할 때 "새로 필요한 부품" 목록으로 따로 알려요. 라이브러리에 넣을지는 디자인 시스템 담당자가 정해요.

## 부품표 규칙 (꼭)

피그마로 옮기는 사람이 이 표만 보고 조립해요.

1. 부품 하나에 요소 하나. 그 요소에 `data-ds="부품 이름"`과 `data-variant="속성=값, 속성=값"`을 달아요.
2. 부품 이름·배리언트는 [`data/components.json`](data/components.json)과 부품 스펙에 적힌 글자 그대로 써요. 지어내지 않아요.
3. 글자가 들어가는 부품은 화면에 보이는 그 글자를 넣어요. 글자가 없는 부품(상태바 등)에는 `data-no-text`를 달아요.
4. 시안 여러 장은 `t-board` 안에 `t-board-item`으로 나란히 놓고, `t-board-label`에 `기능 / 상태` 이름을 적어요 (예: `코스 선택 / 기본`).
5. 키트 JS를 넣으면 화면 아래에 부품표가 자동으로 붙어요. 표에 빠진 부품이 없는지 보고 넘겨요.

## 넘기기 전에 확인

- [ ] 사이트 목록에 없는 부품을 쓰지 않았거나, 썼다면 `NEW:` 표시를 했다
- [ ] hex 값·임의 숫자를 직접 넣지 않았다 (키트 클래스, `var(--color-…)`, `var(--spacing-…)`만)
- [ ] 같은 행동은 같은 버튼 배리언트다 (「계속하기」가 화면마다 다르지 않다)
- [ ] 한 화면에 fill 버튼은 하나다. 글자 버튼을 알약 모양으로 만들지 않았다
- [ ] 학습 화면은 스크롤 없이 한 화면(812)에 다 들어간다. 넘치면 간격부터 줄인다
- [ ] 화면마다 달라야 하는 값(진행 숫자, 제목)을 실제로 바꿨다
- [ ] 모든 화면에 상태바·홈 인디케이터가 똑같이 있다
- [ ] `box-shadow`·`drop-shadow`를 넣지 않았다 (그림자는 떠 있는 버튼에만, [작업 규칙](rules.html) "그림자")
- [ ] 부품표에 빠진 부품이 없다

## 넘기는 법

- 시안 HTML(링크나 파일)과 함께 이렇게 적어요: 무슨 기능의 어떤 화면인지, 기획서 링크, 새로 필요한 부품 목록.
- 피그마로 옮겨 달라고 할 때는 부품표가 들어간 그 HTML을 그대로 넘겨요. 캡처 이미지만 넘기면 부품을 다시 추측해야 해요.
