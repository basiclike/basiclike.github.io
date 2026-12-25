#include <stdio.h>

int main(void)
{
    // 일곱 칸을 만들어 걸음 수를 담는다
    int steps[7];
    for (int i = 0; i < 7; i++)
    {
        printf("걸음 수: ");
        scanf("%d", &steps[i]);
    }
    // 마지막 칸부터 거꾸로 보여 준다
    for (int i = 6; i >= 0; i--)
        printf("%d ", steps[i]);
    printf("\n");
    // 0번 칸을 기억하고 1번부터 6번까지 견준다
    int best = 0;
    for (int i = 1; i < 7; i++)
    {
        if (steps[i] > steps[best])
            best = i;
    }
    // 칸 번호에 1을 더해 몇째 날인지 말한다
    printf("%d 째 날에 %d 걸음\n", best + 1, steps[best]);
    return 0;
}
