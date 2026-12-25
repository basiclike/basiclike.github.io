#include <stdio.h>

int main(void)
{
    int paid, price;

    // 낸 돈과 물건값을 받는다
    printf("낸 돈: ");
    scanf("%d", &paid);
    printf("물건값: ");
    scanf("%d", &price);
    // 남은 돈을 구한다
    int left = paid - price;
    // 5000원 개수를 정하고 남은 돈을 고친다
    int n5000 = left / 5000;
    left = left % 5000;
    // 1000원 개수를 정하고 남은 돈을 고친다
    int n1000 = left / 1000;
    left = left % 1000;
    // 500원 개수를 정하고 남은 돈을 고친다
    int n500 = left / 500;
    left = left % 500;
    // 100원 개수를 정한다
    int n100 = left / 100;
    // 네 가지 개수를 보여 준다
    printf("5000원 %d 1000원 %d 500원 %d 100원 %d\n", n5000, n1000, n500, n100);
    return 0;
}
