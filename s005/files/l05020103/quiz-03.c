#include <stdio.h>

int main(void)
{
    int price, fee;

    // 주문 금액을 받는다
    printf("주문 금액: ");
    scanf("%d", &price);
    // 30000원 이상인지 묻는다
    if (price >= 30000)
    {
        // 예: 배송비를 0으로 정한다
        fee = 0;
    }
    else
    {
        // 아니요: 배송비를 3000으로 정한다
        fee = 3000;
    }
    // 두 길이 만나 낼 돈을 구한다
    int pay = price + fee;
    // 배송비와 낼 돈을 보여 준다
    printf("배송비 %d 낼 돈 %d\n", fee, pay);
    return 0;
}
