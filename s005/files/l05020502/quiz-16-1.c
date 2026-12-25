#include <stdio.h>

int one_line_only(int people);

int main(void)
{
    int last;

    // 인원을 하나씩 늘리며 묻는다
    printf("몇 명까지: ");
    scanf("%d", &last);
    for (int people = 2; people <= last; people++)
    {
        if (one_line_only(people))
            printf("%d ", people);
    }
    printf("\n");
    return 0;
}

// 한 줄로만 설 수 있는지 답을 돌려준다. 1은 예, 0은 아니요
int one_line_only(int people)
{
    for (int rows = 2; rows < people; rows++)
    {
        if (people % rows == 0)
            return 0;
    }
    return 1;
}
