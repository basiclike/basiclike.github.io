from refund import refund_amount


def sales_total(orders, refunded):
    total = 0
    for order in orders:
        total = total + order['금액']
    for order in refunded:
        total = total - refund_amount(order)
    return total
