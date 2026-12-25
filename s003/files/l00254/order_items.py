class MenuItem:
    def __init__(self, name, price):
        self.name = name
        self.price = price

    def subtotal(self):
        return self.price

    def line(self):
        return f"{self.name} {self.subtotal()}"


class Drink(MenuItem):
    def __init__(self, name, price, size):
        super().__init__(name, price)  # 부모의 __init__으로 이름과 가격을 저장한다
        self.size = size

    def subtotal(self):
        extra = 500 if self.size == "L" else 0
        return self.price + extra

    def line(self):
        return f"{self.name}({self.size}) {self.subtotal()}"


class Dessert(MenuItem):
    def __init__(self, name, price, qty):
        super().__init__(name, price)
        self.qty = qty

    def subtotal(self):
        return self.price * self.qty

    def line(self):
        return f"{self.name} x{self.qty} {self.subtotal()}"


# 공통 호출부: 항목의 종류를 묻지 않는다
def print_receipt(items):
    total = 0
    for item in items:
        print(item.line())
        total += item.subtotal()
    print("합계:", total)


cart = [
    Drink("아메리카노", 4500, "L"),
    Dessert("치즈케이크", 6000, 2),
    Drink("카페라테", 5000, "R"),
]
print_receipt(cart)
