menu_prices = {'아메리카노': 3500, '라떼': 4000, '유자차': 4500}
orders = [
    {'메뉴': '아메리카노', '수량': 2},
]

amounts = [menu_prices[order['메뉴']] * order['수량'] for order in orders]

total = 0
for i in range(len(orders)):
    order = orders[i]
    print(f"{order['메뉴']} {order['수량']}잔 {amounts[i]}원")
    total = total + amounts[i]

if total >= 20000:
    discount = 1000
else:
    discount = 0

print(f'할인 {discount}원')
print(f'결제 금액 {total - discount}원')
