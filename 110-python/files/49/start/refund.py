from menu import price_of


# 주문에 금액을 적지 않던 때 만든 함수
def refund_amount(order):
    return price_of(order['메뉴']) * order['수량']
