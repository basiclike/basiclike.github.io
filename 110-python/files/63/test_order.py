import unittest

from order import order_amount, total_amount


class OrderTest(unittest.TestCase):
    def test_two_drinks(self):
        self.assertEqual(order_amount('아메리카노', 2), 7000)

    def test_quantity_boundary(self):
        self.assertEqual(order_amount('라떼', 1), 4000)
        self.assertEqual(order_amount('라떼', 10), 40000)
        for quantity in [0, 11]:
            with self.assertRaises(ValueError):
                order_amount('라떼', quantity)

    def test_unknown_menu(self):
        with self.assertRaises(ValueError):
            order_amount('녹차', 1)

    def test_total(self):
        orders = [{'메뉴': '아메리카노', '수량': 2}, {'메뉴': '유자차', '수량': 1}]
        self.assertEqual(total_amount(orders), 11500)


if __name__ == '__main__':
    unittest.main()
