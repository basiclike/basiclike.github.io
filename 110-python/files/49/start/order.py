from menu import price_of


def make_order(number, name, quantity):
    amount = price_of(name) * quantity
    return {'번호': number, '메뉴': name, '수량': quantity, '금액': amount}
