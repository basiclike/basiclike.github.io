def item_subtotal(item):
    # 예전 방식: 딕셔너리로 받은 항목의 금액을 계산한다
    return item["price"] * item["qty"]


class OrderItem:
    def __init__(self, name, price, qty):
        self.name = name
        self.price = price
        self.qty = qty

    # TODO 1: item_subtotal의 계산을 subtotal(self) 메서드로 옮긴다
    # TODO 2: 수량을 바꾸는 change_qty(self, qty) 메서드를 만든다


class Order:
    def __init__(self):
        self.items = []

    def add(self, item):
        self.items.append(item)

    # TODO 3: 각 항목에게 금액을 물어 더한 합계를 돌려주는 total(self) 메서드를 만든다


print(item_subtotal({"name": "아메리카노", "price": 4500, "qty": 2}))
