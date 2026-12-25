#include <stdio.h>

int main(void)
{
    int pay;
    // 기억할 것 셋을 0으로 둔다
    int total = 0;
    int count = 0;
    int big = 0;

    // 첫 쓴 돈을 받는다
    printf("쓴 돈(끝내려면 0): ");
    scanf("%d", &pay);
    // 0이 아닌 동안 되풀이한다
    while (pay != 0)
    {
        // 합계에 더하고 개수를 늘린다
        total = total + pay;
        count = count + 1;
        // 가장 큰 지출보다 크면 바꾼다
        if (pay > big)
            big = pay;
        // 다음 쓴 돈을 받고 되돌아간다
        printf("쓴 돈(끝내려면 0): ");
        scanf("%d", &pay);
    }
    // 기록이 없는지 묻는다
    if (count == 0)
        printf("기록이 없습니다\n");
    else
        printf("합계 %d 평균 %d 가장 큰 지출 %d\n", total, total / count, big);
    return 0;
}
