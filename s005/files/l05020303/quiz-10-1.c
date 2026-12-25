#include <stdio.h>

int main(void)
{
    int a, b;

    // 쿠키 수와 사탕 수를 받는다
    printf("쿠키 수: ");
    scanf("%d", &a);
    printf("사탕 수: ");
    scanf("%d", &b);
    // 적은 쪽의 수를 끝으로 정한다
    int end = a;
    if (b < end)
        end = b;
    int best = 1;
    // 봉투 수를 1부터 끝까지 넣어 본다
    for (int bags = 1; bags <= end; bags++)
    {
        // 둘 다 나누어떨어지면 보여 주고 마지막 답을 바꾼다
        if (a % bags == 0 && b % bags == 0)
        {
            printf("%d 봉투: 쿠키 %d 사탕 %d\n", bags, a / bags, b / bags);
            best = bags;
        }
    }
    // 마지막 답을 보여 준다
    printf("가장 많이 만들면 %d 봉투\n", best);
    return 0;
}
