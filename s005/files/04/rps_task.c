/* 함수로 나눈 가위바위보(연습 파일)
 * 빌드: gcc -std=c17 -Wall rps_task.c -o rps
 * 손은 1 가위, 2 바위, 3 보로 적는다.
 */
#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int get_user(void);
int get_computer(void);
int judge(int user, int computer);
void print_result(int user, int computer, int result);

int main(void)
{
    int win = 0, draw = 0, lose = 0;
    int user;

    srand((unsigned)time(NULL));
    user = get_user();
    while (user != 0)
    {
        int computer = get_computer();
        int result = judge(user, computer);

        print_result(user, computer, result);
        if (result == 1)
        {
            win++;
        }
        else if (result == 0)
        {
            draw++;
        }
        else
        {
            lose++;
        }
        user = get_user();
    }
    printf("승 %d, 무 %d, 패 %d\n", win, draw, lose);
    return 0;
}

/* TODO: 안내를 찍고 0부터 3까지의 수 하나를 받아 돌려준다. 0은 끝내기이다.
 * 숫자가 아니거나 범위 밖이면 다시 묻는다. */
int get_user(void)
{
    return 0;
}

/* TODO: rand()로 1, 2, 3 가운데 하나를 골라 돌려준다. */
int get_computer(void)
{
    return 1;
}

/* TODO: 사람이 이기면 1, 비기면 0, 지면 -1을 돌려준다. 화면에는 쓰지 않는다. */
int judge(int user, int computer)
{
    return 0;
}

/* TODO: 두 손의 이름과 판정을 한 줄로 찍는다. */
void print_result(int user, int computer, int result)
{
}
