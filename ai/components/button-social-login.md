# Button/Social Login

묶음: 기능 전용 · Button

로그인 방식 선택 화면의 소셜 로그인 버튼 (327x54, Corner Radius 8). • 언제: 로그인 방식 선택, 회원가입 방식 선택 • provider: google(흰 바탕·검정 글자) / apple(#242424) / facebook(#4371AC) / email(#A0A2A6) • 신규가입: facebook·email은 기존 계정 로그인만 되고 신규가입은 안 됨 • 브랜드 색(apple·facebook)은 각 사 가이드 색이라 토큰을 쓰지 않음 • 최근 쓴 방식 표시가 필요하면 Badge/Last Used를 위에 따로 올림 (버튼 안에 들어 있지 않음)

속성: provider:google·apple·facebook·email

- 스펙 (px, 기준 `provider=google`; 괄호 = 토큰 이름, "토큰 없음" = 숫자·색 직접):
  - 전체: 327x54, 가로 정렬, Corner Radius 8 (토큰 없음), 면 background-secondary
    - Content: 212x24, 가로 정렬, 간격 14 (토큰 없음)
      - Icon: 24x24
        - login-google: 18x18
      - Continue with Google: 174x22, 글자색 text-primary, 글자 Subtitle 1/B
  - 배리언트 `provider=google`: 327x54, 면 background-secondary, 글자 text-primary
  - 배리언트 `provider=apple`: 327x54, 면 #242424 (토큰 없음), 글자 text-on-color
  - 배리언트 `provider=facebook`: 327x54, 면 #4371AC (토큰 없음), 글자 text-on-color
  - 배리언트 `provider=email`: 327x54, 면 #A0A2A6 (토큰 없음), 글자 text-on-color
