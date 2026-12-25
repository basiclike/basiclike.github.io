#include <stdio.h>

void add_bonus(void)
{
    score = score + 5;     /* main의 지역 변수를 이름으로 부른다 */
}

int main(void)
{
    int score = 90;
    add_bonus();
    printf("%d\n", score);
    return 0;
}
