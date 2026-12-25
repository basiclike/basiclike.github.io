class OrderItem:
    MIN_QTY = 1
    MAX_QTY = 10

    def __init__(self, name, price, qty):
        if not self.MIN_QTY <= qty <= self.MAX_QTY:
            raise ValueError(f"수량은 {self.MIN_QTY}~{self.MAX_QTY}만 가능합니다: {qty}")
        self.name = name
        self.price = price
        self.__qty = qty

    def get_qty(self):
        return self.__qty

    def set_qty(self, qty):
        if self.MIN_QTY <= qty <= self.MAX_QTY:
            self.__qty = qty
            return True
        print(f"수량은 {self.MIN_QTY}~{self.MAX_QTY}만 가능합니다:", qty)
        return False

    def subtotal(self):
        return self.price * self.__qty


# 영수증 담당이 qty와 subtotal을 값처럼 읽는다고 생각하고 쓴 코드
def print_receipt(items):
    total = 0
    for item in items:
        print(f"{item.name} x{item.qty} = {item.subtotal}")
        total += item.subtotal
    print("합계:", total)


cart = [OrderItem("아메리카노", 4500, 2), OrderItem("카페라테", 5000, 1)]
print("메서드로 읽기:", cart[0].get_qty(), cart[0].subtotal())
print_receipt(cart)
