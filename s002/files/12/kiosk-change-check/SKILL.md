---
name: kiosk-change-check
description: 하루커피 키오스크의 코드(menu.js, cart.js, app.js, index.html, style.css)를 고친 뒤, 끝났다고 말하기 전에 쓴다. 사용자가 /kiosk-change-check로 부를 때도 쓴다.
---

# 키오스크 변경 뒤 점검

코드를 고친 뒤 아래 차례를 모두 마치기 전에는 끝났다고 말하지 않는다.

1. `git status`로 바뀐 파일 목록을 보인다.
2. `git diff`로 바뀐 줄을 읽고, 사용자의 이번 요청에 없는 변경이 있으면 그 줄을 짚어 알린다.
3. `menu.js`의 메뉴와 가격이 `docs/haru-menu.md`와 같은지 본다. 다르면 다른 줄을 알린다.
4. 사용자에게 직접 확인할 것을 적어 준다.
   - `tests.html`을 브라우저로 열어 `통과 n / 전체 n`을 확인한다.
   - 이번 변경과 관련된 요구사항(REQ ID)마다 `index.html`에서 누를 차례와 기대 결과를 적는다.
5. 마지막에 `확인한 것`과 `사용자가 확인할 것`을 나눈 표로 끝낸다.
