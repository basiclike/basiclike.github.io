#include <stdio.h>

int main(void)
{
    // 당번 차례와 몇 주 뒤인지를 준비한다
    const char *names[5] = {"가은", "민준", "서연", "도윤", "하린"};
    int weeks;
    printf("몇 주 뒤: ");
    scanf("%d", &weeks);
    // 정한 주만큼 되풀이한다
    for (int week = 0; week < weeks; week++)
    {
        // 맨 앞 이름을 빼 둔다
        const char *first = names[0];
        // 앞 칸부터 한 칸씩 당긴다
        for (int i = 0; i < 4; i++)
            names[i] = names[i + 1];
        // 빼 둔 이름을 마지막 칸에 넣는다
        names[4] = first;
    }
    // 바뀐 차례를 보여 준다
    for (int i = 0; i < 5; i++)
        printf("%s ", names[i]);
    printf("\n");
    return 0;
}
