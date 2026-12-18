# 30,000원 이상 주문하면 배송비가 0원이어야 한다.
order_amount = 30000

if order_amount > 30000:
    shipping_fee = 0
else:
    shipping_fee = 3000

print('배송비', shipping_fee)
