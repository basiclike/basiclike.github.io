#include <stdio.h>

int main(void)
{
    int t;

    // 맞춘 시간을 남은 시간으로 둔다
    printf("맞춘 시간(초): ");
    scanf("%d", &t);
    // 남은 시간이 0보다 큰 동안 되풀이한다
    while (t > 0)
    {
        // 남은 시간을 알린다
        printf("%d 초 남음\n", t);
        // 10을 줄이고 마름모로 돌아간다
        t = t - 10;
    }
    // 완료를 알린다
    printf("완료\n");
    return 0;
}
