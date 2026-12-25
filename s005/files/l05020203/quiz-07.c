#include <stdio.h>

int main(void)
{
    int low, price;
    int shop = 1;

    // 1번 가게의 값을 최저가로 적는다
    printf("1번 가게: ");
    scanf("%d", &low);
    // 2번 가게가 더 싼지 묻고, 싸면 둘을 함께 바꾼다
    printf("2번 가게: ");
    scanf("%d", &price);
    if (price < low)
    {
        low = price;
        shop = 2;
    }
    // 3번 가게도 똑같이 한다
    printf("3번 가게: ");
    scanf("%d", &price);
    if (price < low)
    {
        low = price;
        shop = 3;
    }
    // 기억한 번호와 값을 보여 준다
    printf("%d 번 가게가 %d 원으로 가장 쌈\n", shop, low);
    return 0;
}
