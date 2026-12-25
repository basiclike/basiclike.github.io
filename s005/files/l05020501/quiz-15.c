#include <stdio.h>

int parking(int minute);

// 첫째 장: 차 세 대를 보내고 합계를 낸다
int main(void)
{
    int total = 0;

    for (int car = 1; car <= 3; car++)
    {
        int minute;
        printf("주차한 시간(분): ");
        scanf("%d", &minute);
        // 요금 구하기를 부른다
        int fee = parking(minute);
        printf("%d 번 차 %d\n", car, fee);
        total = total + fee;
    }
    printf("합계 %d\n", total);
    return 0;
}

// 둘째 장: 시간을 받아 요금을 돌려준다
int parking(int minute)
{
    if (minute <= 30)
        return 0;
    else if (minute <= 120)
        return 3000;
    else
        return 10000;
}
