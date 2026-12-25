# 더 짧은 addItem (연습용)

`cart.js`의 `addItem`을 짧게 줄였다며 받은 코드입니다. 자동으로 돌아가는 확인이 무엇을 잡는지 보려고 준비한 연습용이며, 동작이 원래와 다릅니다.

```js
function addItem(cart, item) {
  const i = cart.findIndex((line) => sameChoice(line, item));
  const line = { ...item, extras: item.extras.slice() };
  cart.splice(i >= 0 ? i : cart.length, i >= 0 ? 1 : 0, line);
  return cart;
}
```
