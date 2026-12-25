#include <stdio.h>

int main(void)
{
    int minute, fee;

    // 주차한 시간을 받는다
    printf("주차한 시간(분): ");
    scanf("%d", &minute);
    // 좁은 조건부터 묻는다
    if (minute <= 30)
        fee = 0;
    else if (minute <= 120)
        fee = 3000;
    else
        fee = 10000;
    // 세 길이 만나 요금을 보여 준다
    printf("주차 요금 %d\n", fee);
    return 0;
}
