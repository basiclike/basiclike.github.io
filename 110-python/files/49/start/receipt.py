def receipt_line(order):
    return f"{order['번호']}번 {order['메뉴']} {order['수량']}잔 {order['금액']}원"
