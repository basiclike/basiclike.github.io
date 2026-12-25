#include <stdio.h>

int main(void)
{
    int day, last;

    // 날짜와 끝자리를 받는다
    printf("오늘 날짜: ");
    scanf("%d", &day);
    printf("차 번호 끝자리: ");
    scanf("%d", &last);
    // 둘을 2로 나눈 나머지가 같은지 묻는다
    if (day % 2 == last % 2)
        printf("운행할 수 있음\n");
    else
        printf("쉬는 날\n");
    return 0;
}
