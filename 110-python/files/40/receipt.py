store_order = 11000    # 매장 주문
takeout_order = 9000   # 포장 주문

# 매장 영수증
store_pay = store_order
if store_order >= 10000:
    store_pay = store_order * 90 // 100
print("매장 영수증", store_pay)

# 포장 영수증
takeout_pay = takeout_order
if takeout_order >= 10000:
    takeout_pay = takeout_order * 90 // 100
print("포장 영수증", takeout_pay)

# 하루 합계
day_total = 0
for order in [store_order, takeout_order]:
    order_pay = order
    if order >= 10000:
        order_pay = order * 90 // 100
    print("  합계에 더한 금액", order_pay)
    day_total = day_total + order_pay
print("하루 합계", day_total)
