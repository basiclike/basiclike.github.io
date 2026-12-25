COUPON_MIN = 10000


def add_item(order, name, price, qty):
    order["items"].append({"name": name, "price": price, "qty": qty})
    order["total"] = order["total"] + price * qty


def remove_item(order, name):
    for item in order["items"]:
        if item["name"] == name:
            order["items"].remove(item)
            order["total"] = order["total"] - item["price"] * item["qty"]
            break


def apply_coupon(order):
    # 쿠폰: 주문 금액이 기준 이상이면 1000원 할인
    if order["total"] >= COUPON_MIN:
        order["total"] = order["total"] - 1000


def receipt(order):
    for item in order["items"]:
        print(f"  {item['name']} {item['price']}원 x {item['qty']}")
    if order["total"] >= 10000:
        print("  쿠폰 사용 가능 주문")
    print("  결제 금액:", order["total"])


if __name__ == "__main__":
    order = {"items": [], "total": 0}
    add_item(order, "아메리카노", 4500, 2)
    add_item(order, "치즈케이크", 6000, 1)
    apply_coupon(order)
    print("[쿠폰 적용 후]")
    receipt(order)

    remove_item(order, "치즈케이크")
    print("[케이크 취소 후]")
    receipt(order)
