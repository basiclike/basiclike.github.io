#include <stdio.h>

int main(void)
{
    int coffee, cake, people;

    // 커피, 케이크, 사람 수를 받는다
    printf("커피 잔 수: ");
    scanf("%d", &coffee);
    printf("케이크 조각 수: ");
    scanf("%d", &cake);
    printf("사람 수: ");
    scanf("%d", &people);
    // 합계를 구한다
    int total = 4500 * coffee + 6000 * cake;
    // 한 사람이 낼 돈을 구한다
    int each = total / people;
    // 남는 돈을 구한다
    int left = total % people;
    // 세 값을 보여 준다
    printf("합계 %d 한 사람 %d 남는 돈 %d\n", total, each, left);
    return 0;
}
