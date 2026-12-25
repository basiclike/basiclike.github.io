#include <stdio.h>

int main(void)
{
    const char *names[4] = {"가은", "민준", "서연", "도윤"};
    int times[4] = {52, 47, 58, 45};

    // 정할 자리를 첫째부터 셋째까지 옮긴다
    for (int i = 0; i < 3; i++)
    {
        // 상자 1: 남은 사람 가운데 가장 빠른 사람 찾기
        int fast = i;
        for (int j = i + 1; j < 4; j++)
        {
            if (times[j] < times[fast])
                fast = j;
        }
        // 상자 2: 지금 자리의 사람과 바꾸기 (기록과 이름을 함께)
        int keep_time = times[i];
        times[i] = times[fast];
        times[fast] = keep_time;
        const char *keep_name = names[i];
        names[i] = names[fast];
        names[fast] = keep_name;
    }
    // 등수, 이름, 기록을 보여 준다
    for (int i = 0; i < 4; i++)
        printf("%d 등 %s %d\n", i + 1, names[i], times[i]);
    return 0;
}
