class Order:
    coupon_min = 10000
    items = []

    def add(self, name, price, qty):
        self.items.append((name, price, qty))

    def total(self):
        return sum(price * qty for name, price, qty in self.items)


a = Order()
b = Order()
a.add("아메리카노", 4500, 2)
b.add("치즈케이크", 6000, 1)
print("손님 A:", a.items, a.total())
print("손님 B:", b.items, b.total())
print("같은 목록인가:", a.items is b.items)
