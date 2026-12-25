class Drink:
    kind = "drink"

    def __init__(self, name, price, size):
        self.name = name
        self.price = price
        self.size = size  # "R" 또는 "L". L은 500원을 더한다


class Dessert:
    kind = "dessert"

    def __init__(self, name, price, qty):
        self.name = name
        self.price = price
        self.qty = qty


# 영수증을 출력하는 쪽
def print_receipt(items):
    for item in items:
        if item.kind == "drink":
            extra = 500 if item.size == "L" else 0
            print(f"{item.name}({item.size}) {item.price + extra}")
        elif item.kind == "dessert":
            print(f"{item.name} x{item.qty} {item.price * item.qty}")


# 합계를 계산하는 쪽
def order_total(items):
    total = 0
    for item in items:
        if item.kind == "drink":
            extra = 500 if item.size == "L" else 0
            total += item.price + extra
        elif item.kind == "dessert":
            total += item.price * item.qty
    return total


cart = [Drink("아메리카노", 4500, "L"), Dessert("치즈케이크", 6000, 2)]
print_receipt(cart)
print("합계:", order_total(cart))
