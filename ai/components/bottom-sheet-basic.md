# Bottom Sheet/Basic

묶음: 공통 · Bottom Sheet

아래에서 올라오는 시트 (제목·본문·내용 칸·버튼). • 언제: 옵션 고르기, 정렬, 추가 설명, 본문이 길어 Dialog에 안 맞는 확인 • 쓰지 말 것: 짧은 확인 (→ Dialog/Basic) • 버튼: false 없음 / true 메인 1개 / two 세로 2개 / half 한 줄에 반반 2개 • 보조는 style=secondary(two는 위, half는 왼쪽), 메인은 style=fill. 시트 안에서는 높이 48, 버튼 사이 8 • two와 half 고르기: 글자가 길거나 둘 다 중요한 선택이면 two, 짧은 쌍(취소/확인)이면 half • 함께: Bottom Sheet/Content Slot, System/Sheet Top iOS 26, Button/Full Width

속성: button:false·true·two·half

- 스펙 (px, 기준 `button=false`; 괄호 = 토큰 이름, "토큰 없음" = 숫자·색 직접):
  - 전체: 375x290, 세로 정렬, 여백 위 16 (Spacing/16) · 오른 20 (Spacing/20) · 아래 34 (토큰 없음) · 왼 20 (Spacing/20), 간격 20 (Spacing/20), Corner Radius 20 (토큰 없음) 20 (토큰 없음) 0 0, 면 background-secondary
    - Top: 335x24, 가로 정렬
      - Close: 24x24, 부품 Icon/Close 24
    - Text: 335x56, 세로 정렬, 간격 8 (Spacing/8)
      - Title: 335x28, 글자색 text-primary, 글자 Head 3/B
      - Body: 335x20, 글자색 text-secondary, 글자 Body 2/R
    - Content: 335x120, 세로 정렬, Corner Radius 12 (Radius/12), 선 border-tertiary 1, 부품 Bottom Sheet/Content Slot
  - 배리언트 `button=false`: 375x290, 면 background-secondary, 글자 text-primary
  - 배리언트 `button=true`: 375x358, 면 background-secondary, 글자 text-primary
  - 배리언트 `button=two`: 375x414, 면 background-secondary, 글자 text-primary
  - 배리언트 `button=half`: 375x358, 면 background-secondary, 글자 text-primary
  - 배리언트 `button=true` 자세히 (기준과 다른 부분):
    - 전체: 375x358, 세로 정렬, 여백 위 16 (Spacing/16) · 오른 20 (Spacing/20) · 아래 34 (토큰 없음) · 왼 20 (Spacing/20), 간격 20 (Spacing/20), Corner Radius 20 (토큰 없음) 20 (토큰 없음) 0 0, 면 background-secondary
      - Primary Button: 335x48, 가로 정렬, 여백 위아래 10 (Spacing/10) · 좌우 16 (Spacing/16), 간격 10 (Spacing/10), Corner Radius 8 (Radius/8), 면 button-primary, 부품 Button/Full Width
  - 배리언트 `button=two` 자세히 (기준과 다른 부분):
    - 전체: 375x414, 세로 정렬, 여백 위 16 (Spacing/16) · 오른 20 (Spacing/20) · 아래 34 (토큰 없음) · 왼 20 (Spacing/20), 간격 20 (Spacing/20), Corner Radius 20 (토큰 없음) 20 (토큰 없음) 0 0, 면 background-secondary
      - Buttons: 335x104, 세로 정렬, 간격 8 (토큰 없음)
        - Secondary Button: 335x48, 가로 정렬, 여백 위아래 10 (Spacing/10) · 좌우 16 (Spacing/16), 간격 10 (Spacing/10), Corner Radius 8 (Radius/8), 면 button-secondary, 부품 Button/Full Width
        - Primary Button: 335x48, 가로 정렬, 여백 위아래 10 (Spacing/10) · 좌우 16 (Spacing/16), 간격 10 (Spacing/10), Corner Radius 8 (Radius/8), 면 button-primary, 부품 Button/Full Width
  - 배리언트 `button=half` 자세히 (기준과 다른 부분):
    - 전체: 375x358, 세로 정렬, 여백 위 16 (Spacing/16) · 오른 20 (Spacing/20) · 아래 34 (토큰 없음) · 왼 20 (Spacing/20), 간격 20 (Spacing/20), Corner Radius 20 (토큰 없음) 20 (토큰 없음) 0 0, 면 background-secondary
      - Buttons: 335x48, 가로 정렬, 간격 8 (토큰 없음)
        - Secondary Button: 164x48, 가로 정렬, 여백 위아래 10 (Spacing/10) · 좌우 16 (Spacing/16), 간격 10 (Spacing/10), Corner Radius 8 (Radius/8), 면 button-secondary, 부품 Button/Full Width
        - Primary Button: 164x48, 가로 정렬, 여백 위아래 10 (Spacing/10) · 좌우 16 (Spacing/16), 간격 10 (Spacing/10), Corner Radius 8 (Radius/8), 면 button-primary, 부품 Button/Full Width
