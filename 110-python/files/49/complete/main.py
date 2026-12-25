from order import make_order
from receipt import receipt_line
from refund import refund_amount
from report import sales_total


def main():
    orders = [
        make_order(1, '아메리카노', 2, 1),
        make_order(2, '라떼', 1),
        make_order(3, '유자차', 1),
    ]
    for order in orders:
        print(receipt_line(order))

    refunded = [orders[0]]
    print(f'1번 주문 환불 {refund_amount(orders[0])}원')
    print(f'오늘 매출 {sales_total(orders, refunded)}원')


if __name__ == '__main__':
    main()
