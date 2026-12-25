def show_total(price, qty):
    print(price * qty)


def get_total(price, qty):
    return price * qty


x = show_total(4000, 2)
print("show_total에서 받은 x:", x)

x = get_total(4000, 2)
print("get_total에서 받은 x:", x)
