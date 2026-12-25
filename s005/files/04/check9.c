#include <stdio.h>

int judge(int user, int computer);

int main(void)
{
    int cases[9][3] = {
        {1, 1, 0}, {1, 2, -1}, {1, 3, 1},
        {2, 1, 1}, {2, 2, 0}, {2, 3, -1},
        {3, 1, -1}, {3, 2, 1}, {3, 3, 0},
    };
    int wrong = 0;

    for (int i = 0; i < 9; i++)
    {
        int user = cases[i][0];
        int computer = cases[i][1];
        int expected = cases[i][2];
        int result = judge(user, computer);

        printf("나 %d, 컴퓨터 %d, 답 %2d, 결과 %2d", user, computer, expected, result);
        if (result != expected)
        {
            printf("  <- 다름");
            wrong++;
        }
        printf("\n");
    }
    printf("다른 것 %d개\n", wrong);
    return 0;
}

int judge(int user, int computer)
{
    if (user == computer)
    {
        return 0;
    }
    if ((user == 1 && computer == 3) || (user == 2 && computer == 1) || (user == 3 && computer == 2))
    {
        return 1;
    }
    return -1;
}
