#include <stdio.h>

int most_bags(int a, int b);

int main(void)
{
    int cookie, candy, jelly;

    printf("쿠키 수: ");
    scanf("%d", &cookie);
    printf("사탕 수: ");
    scanf("%d", &candy);
    printf("젤리 수: ");
    scanf("%d", &jelly);
    // 두 번 이어서 부른다
    int two = most_bags(cookie, candy);
    int three = most_bags(two, jelly);
    printf("가장 많이 만들면 %d 봉투\n", three);
    return 0;
}

// 두 수를 받아 가장 많은 봉투 수를 돌려준다
int most_bags(int a, int b)
{
    int start = a;
    if (b < start)
        start = b;
    // 큰 수부터 보아 처음 찾은 답을 돌려준다
    for (int bags = start; bags > 1; bags--)
    {
        if (a % bags == 0 && b % bags == 0)
            return bags;
    }
    // 봉투 하나에는 언제나 담을 수 있다
    return 1;
}
