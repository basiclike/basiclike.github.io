#include <stdio.h>

int read_scores(int scores[], int max);
void find_ends(int scores[], int count, int ends[]);
int count_score(int scores[], int count, int target);
double average(int scores[], int count);

// 큰 흐름: 읽고, 비었는지 묻고, 양 끝을 찾고, 막대와 평균을 보여 준다
int main(void)
{
    int scores[100];
    int ends[2];

    printf("점수를 빈칸으로 나눠 적기: ");
    int count = read_scores(scores, 100);
    if (count == 0)
    {
        printf("셀 점수가 없습니다\n");
        return 0;
    }
    find_ends(scores, count, ends);
    for (int target = ends[0]; target <= ends[1]; target++)
    {
        int stars = count_score(scores, count, target);
        printf("%d 점 ", target);
        for (int i = 0; i < stars; i++)
            printf("*");
        printf("\n");
    }
    printf("응답 %d 개, 평균 %.1f\n", count, average(scores, count));
    return 0;
}

// 점수 읽기: 바른 점수만 배열에 담고 담은 개수를 돌려준다
int read_scores(int scores[], int max)
{
    int count = 0;
    int length = 0;     // 지금 읽는 낱말의 글자 수
    char ch = ' ', last = ' ';

    while (ch != '\n')
    {
        scanf("%c", &ch);
        if (ch != ' ' && ch != '\n')
        {
            last = ch;
            length = length + 1;
        }
        else
        {
            // 낱말이 끝났다. 한 글자이고 1부터 5까지이면 담는다
            if (length == 1 && last >= '1' && last <= '5' && count < max)
            {
                scores[count] = last - '0';
                count = count + 1;
            }
            length = 0;
        }
    }
    return count;
}

// 양 끝 찾기: 가장 낮은 점수를 ends[0]에, 가장 높은 점수를 ends[1]에 담는다
void find_ends(int scores[], int count, int ends[])
{
    ends[0] = scores[0];
    ends[1] = scores[0];
    for (int i = 1; i < count; i++)
    {
        if (scores[i] < ends[0])
            ends[0] = scores[i];
        if (scores[i] > ends[1])
            ends[1] = scores[i];
    }
}

// 점수 세기
int count_score(int scores[], int count, int target)
{
    int same = 0;

    for (int i = 0; i < count; i++)
    {
        if (scores[i] == target)
            same = same + 1;
    }
    return same;
}

// 평균 내기
double average(int scores[], int count)
{
    int total = 0;

    for (int i = 0; i < count; i++)
        total = total + scores[i];
    return (double)total / count;
}
