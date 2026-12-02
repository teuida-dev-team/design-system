# Input/Checkbox

묶음: 공통 · Input

체크박스 (off·on). • 언제: 동의·확인처럼 체크해야 다음 버튼이 켜지는 한 가지 항목 (예: 녹음 저장 동의 팝업의 만 14세 확인) • 쓰지 말 것: 설정 켜기·끄기 (→ Input/Switch iOS), 여러 개 중 하나 고르기 (→ List/Option Item) • 함께: 오른쪽에 글자 Subtitle 2/M · text-primary를 8 간격으로 붙이고, 상자와 글자 전체를 터치 영역으로 • 쓰는 곳(실제 앱): 아직 없음 (26.11 음성 수집 동의에서 처음 사용).

속성: state:off·on

- 스펙 (px, 기준 `state=off`; 괄호 = 토큰 이름, "토큰 없음" = 숫자·색 직접):
  - 전체: 22x22, 가로 정렬, Corner Radius 4 (Radius/4), 선 border-inactive 1.5
  - 배리언트 `state=off`: 22x22, 선 border-inactive
  - 배리언트 `state=on`: 22x22, 면 icon-highlight
  - 배리언트 `state=on` 자세히 (기준과 다른 부분):
    - 전체: 22x22, 가로 정렬, Corner Radius 4 (Radius/4), 면 icon-highlight
      - Icon/Check 18: 18x18, 가로 정렬, 부품 Icon/Check 18
