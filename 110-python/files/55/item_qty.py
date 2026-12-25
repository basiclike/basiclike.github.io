class OrderItem:
    def __init__(self, name, price, qty):
        self.name = name
        self.price = price
        self.qty = qty

    def subtotal(self):
        return self.price * self.qty

    def change_qty(self, qty):
        if 1 <= qty <= 10:
            self.qty = qty
        else:
            print("수량은 1~10만 가능합니다:", qty)


coffee = OrderItem("아메리카노", 4500, 2)
coffee.change_qty(30)
print("메서드로 바꾼 뒤:", coffee.qty, coffee.subtotal())

coffee.qty = -5
print("직접 대입한 뒤:", coffee.qty, coffee.subtotal())

latte = OrderItem("카페라테", 5000, 99)
print("만들 때 넣은 수량:", latte.qty, latte.subtotal())
