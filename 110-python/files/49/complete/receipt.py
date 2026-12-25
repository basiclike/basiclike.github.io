def receipt_line(order):
    line = f"{order['번호']}번 {order['메뉴']} {order['수량']}잔 {order['금액']}원"
    if order['할인'] > 0:
        line = line + f" (텀블러 할인 {order['할인']}원)"
    return line
