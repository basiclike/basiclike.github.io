#include <stdio.h>

int main(void)
{
    int n;

    // 몇 달 동안 모을지 받고 시작값을 정한다
    printf("몇 달: ");
    scanf("%d", &n);
    int put = 0;
    int total = 0;
    // 1부터 n까지 몇째 달을 센다
    for (int month = 1; month <= n; month++)
    {
        // 넣을 돈을 늘리고 모인 돈에 더한다
        put = put + 1;
        total = total + put;
        // 6의 배수인 달이면 5를 뺀다
        if (month % 6 == 0)
            total = total - 5;
    }
    // 모인 돈을 보여 준다
    printf("%d 만 원\n", total);
    return 0;
}
