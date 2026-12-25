import unittest

from order import make_order
from receipt import receipt_line
from refund import refund_amount
from report import sales_total


class KeepTest(unittest.TestCase):
    def test_amount(self):
        order = make_order(1, '아메리카노', 2)
        self.assertEqual(order['금액'], 7000)

    def test_receipt(self):
        order = make_order(1, '아메리카노', 2)
        self.assertEqual(receipt_line(order), '1번 아메리카노 2잔 7000원')

    def test_refund(self):
        order = make_order(1, '아메리카노', 2)
        self.assertEqual(refund_amount(order), 7000)

    def test_sales(self):
        order = make_order(1, '아메리카노', 2)
        latte = make_order(2, '라떼', 1)
        self.assertEqual(sales_total([order, latte], [order]), 4000)


class TumblerTest(unittest.TestCase):
    def test_amount(self):
        order = make_order(1, '아메리카노', 2, 1)
        self.assertEqual(order['금액'], 6700)

    def test_receipt(self):
        order = make_order(1, '아메리카노', 2, 1)
        self.assertEqual(receipt_line(order), '1번 아메리카노 2잔 6700원 (텀블러 할인 300원)')

    def test_refund(self):
        order = make_order(1, '아메리카노', 2, 1)
        self.assertEqual(refund_amount(order), 6700)

    def test_sales(self):
        order = make_order(1, '아메리카노', 2, 1)
        latte = make_order(2, '라떼', 1)
        self.assertEqual(sales_total([order, latte], [order]), 4000)


if __name__ == '__main__':
    unittest.main()
