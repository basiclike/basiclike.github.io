MENU = {'아메리카노': 3500, '라떼': 4000, '유자차': 4500}


def order_amount(name, quantity):
    return MENU[name] * quantity


if __name__ == '__main__':
    print(order_amount('아메리카노', 2))
