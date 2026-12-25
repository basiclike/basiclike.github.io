#include <stdio.h>

int main(void)
{
    int h, m, run;

    // 시작 시, 시작 분, 상영 시간을 받는다
    printf("시작 시: ");
    scanf("%d", &h);
    printf("시작 분: ");
    scanf("%d", &m);
    printf("상영 시간(분): ");
    scanf("%d", &run);
    // 0시부터 센 분을 구한다
    int total = h * 60 + m + run;
    // 시와 분으로 나눈다
    int end_h = total / 60;
    int end_m = total % 60;
    // 시를 24로 나눈 나머지를 구한다
    end_h = end_h % 24;
    // 끝나는 시각을 보여 준다
    printf("%d 시 %d 분에 끝남\n", end_h, end_m);
    return 0;
}
