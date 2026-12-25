#include <stdio.h>

int main(void)
{
    int a, b, c;
    int sum;

    printf("수 세 개: ");
    if (scanf("%d %d %d", &a, &b, &c) != 3)
    {
        printf("수 세 개를 입력해야 합니다.\n");
        return 1;
    }
    sum = a + b + c;
    printf("합 %d, 평균 %.2f\n", sum, (double)sum / 3);
    return 0;
}
