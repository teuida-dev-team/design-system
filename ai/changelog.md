# 변경 기록

라이브러리와 사이트가 바뀐 내용이에요. 최신이 위에 있어요. 라이브러리는 주 1회 묶어서 게시하고, 게시 후 사이트도 다시 만들어요.

## 2026-12-13

- 스트릭 가이드라인: '1. 식물 아이콘 그리기'에 [콘텐츠·마케팅 이미지에서 쓸 때](streak.html) 추가. SNS·광고·AI 이미지에서 식물이를 쓸 때 되는 것·안 되는 것(형태·표정·컬러·소품·얼룩), 확인 필요 2개

## 2026-12-09

- 규칙 추가: 그림자(작업 규칙 페이지)는 기본으로 쓰지 않아요. 떠 있는 버튼(스트릭 플로팅 버튼)과 글래스·iOS 시스템 부품만 예외. 카드·말풍선·툴팁·선택된 옵션에는 넣지 않아요.
- 시안 키트: 화면 틀 그림자를 얇은 테두리로 바꿈. 넘기기 전 확인 목록에 "그림자 없음" 추가.
- 라이브러리: `Tooltip/Mini`, `Story/Line Card Swipe Guide` 말풍선, `Button/Choice` 선택·오답 상태, `Speaking/VUI` 마이크 버튼의 그림자 뺌 (게시함)

## 2026-12-08

- 토큰 값 바로잡음: `button-text-primary`는 흰색 #FFFFFF(민트 버튼 위 글자), `button-text-tertiary`는 #252525. 라이브러리는 12-02에 바뀌었는데 사이트 토큰이 옛 값이라, 시안 키트의 민트 버튼 글자가 진한 회색으로 나왔어요.
- 규칙 추가: 민트 면 위 글자는 항상 흰색. 진한 민트 `button-text-highlight`는 연한 민트 면 위에서만.

## 2026-12-02

- [시안 그리기 (피그마 없이)](mockup.html) 추가: 시안 키트(`kit/`)로 HTML 시안을 그리고 부품표를 붙여 넘기는 법
- 부품 설명·속성·스펙을 지금 라이브러리 기준으로 다시 맞춤 (설명 162개, 스펙 20개)
  - `Dialog/Basic`: 안 버튼이 Button/Full Width(Corner Radius 8, 높이 44, 취소는 style=secondary)
  - `Bottom Sheet/Basic`: 버튼 배리언트 two·half 추가
  - `Button/Full Width`: style=secondary 추가, 좌우 여백 16
- 새 부품: `Input/Checkbox`, `Button/Social Login`, `Badge/Last Used`
- 새 토큰: `status-badge-highlight` (민트 뱃지 바탕)

## 2026-11-05

- 사이트 첫 공개 (초안)
- 부품 248개 목록, 아이콘·이미지를 뺀 144개 부품에 스펙 (크기·여백·간격·Corner Radius·부분별 토큰·배리언트별 색)
- 토큰 파일 (JSON · CSS), 색 대비 표
- 배리언트 전체 스펙 (부품 72개, 기준과 다른 부분), 부품별 스펙 파일 (`ai/components/`, `data/specs/`)
- 아이콘 SVG 127개 (아이콘 98종)
- 현행 화면 168장 (기능 18개, 플로우 순서, 화면별 쓴 부품)
- 라이브러리: Archive 부품 설명 첫 줄에 `📦 Archive` 표시 (게시 대기)

## 2026-11-04

- 라이브러리: 유리 탭바·유리 버튼·Nav Bar iOS 26 등 투명도 복구 (게시 대기)

## 2026-10-28

- `icon-tertiary`를 회색 #9E9E9E로 변경

## 2026-10-27

- 역할 토큰 정리: `text-on-color`, `icon-on-color`, `text-alert`, `text-failed` 등 "무엇을 칠하나 → 어떤 토큰" 표 확정
- 텍스트 스타일 27개로 정리 (Caption 2, Head 4/M, Number/EB 추가)

## 2026-10-20

- 디자인 시스템 결정 20개 확정: 라이브러리 3페이지(Foundation · Components · Archive), 이름 규칙, 색 우선순위
