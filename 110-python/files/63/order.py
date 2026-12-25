import csv

MENU = {'아메리카노': 3500, '라떼': 4000, '유자차': 4500}
MAX_QUANTITY = 10


def order_amount(name, quantity):
    if name not in MENU:
        raise ValueError('메뉴에 없는 이름입니다.')
    if quantity < 1 or quantity > MAX_QUANTITY:
        raise ValueError(f'수량은 1부터 {MAX_QUANTITY}까지 입력합니다.')
    return MENU[name] * quantity


def total_amount(orders):
    total = 0
    for order in orders:
        total = total + order_amount(order['메뉴'], order['수량'])
    return total


def save_orders(path, orders):
    with open(path, 'w', encoding='utf-8-sig', newline='') as file:
        writer = csv.DictWriter(file, fieldnames=['메뉴', '수량', '금액'])
        writer.writeheader()
        for order in orders:
            amount = order_amount(order['메뉴'], order['수량'])
            writer.writerow({'메뉴': order['메뉴'], '수량': order['수량'], '금액': amount})


def main():
    orders = []
    while True:
        name = input('메뉴 이름(끝내려면 0) ')
        if name == '0':
            break
        try:
            quantity = int(input('수량 '))
            amount = order_amount(name, quantity)
        except ValueError as error:
            print('주문을 받지 않았습니다.', error)
            continue
        orders.append({'메뉴': name, '수량': quantity})
        print(f'{name} {quantity}잔 {amount}원')
    print(f'결제 금액 {total_amount(orders)}원')
    if orders:
        save_orders('orders.csv', orders)
        print('orders.csv에 저장했습니다.')


if __name__ == '__main__':
    main()
