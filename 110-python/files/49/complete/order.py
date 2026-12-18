from menu import price_of

TUMBLER_DISCOUNT = 300


def make_order(number, name, quantity, tumblers=0):
    discount = TUMBLER_DISCOUNT * tumblers
    amount = price_of(name) * quantity - discount
    return {'번호': number, '메뉴': name, '수량': quantity, '할인': discount, '금액': amount}
