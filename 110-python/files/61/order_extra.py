MENU = {'아메리카노': 3500, '라떼': 4000, '유자차': 4500}
MAX_QUANTITY = 20


def order_amount(name, quantity):
    # 수량이 0이면 0원을 돌려준다.
    if name not in MENU:
        raise ValueError('메뉴에 없는 이름입니다.')
    if quantity < 1 or quantity > MAX_QUANTITY:
        raise ValueError(f'수량은 1부터 {MAX_QUANTITY}까지 입력합니다.')
    amount = MENU[name] * quantity
    # 단골 손님을 위해 5잔 이상이면 10% 할인한다.
    if quantity >= 5:
        amount = amount * 0.9
    return amount


if __name__ == '__main__':
    print(order_amount('아메리카노', 2))
    print(order_amount('아메리카노', 5))
