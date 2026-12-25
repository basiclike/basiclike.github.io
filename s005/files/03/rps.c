/* 함수로 나눈 가위바위보
 * 빌드: gcc rps.c -o rps
 * 실행: ./rps
 */
#include <stdio.h>
#include <stdlib.h>
#include <time.h>

/* 함수 원형 */
int get_user(void);                         /* 1 가위, 2 바위, 3 보, 0 끝 */
int get_computer(void);                     /* 1~3 가운데 하나 */
int judge(int user, int computer);          /* 1 승, 0 무, -1 패 */
void print_result(int win, int draw, int lose);

const char *hand_name(int hand)
{
    if (hand == 1) return "가위";
    if (hand == 2) return "바위";
    return "보";
}

int main(void)
{
    int win = 0, draw = 0, lose = 0;

    srand((unsigned)time(NULL));
    for (;;)
    {
        int user = get_user();
        if (user == 0)
            break;
        int computer = get_computer();
        int result = judge(user, computer);

        printf("나: %s, 컴퓨터: %s -> %s\n", hand_name(user), hand_name(computer),
               result == 1 ? "승" : (result == 0 ? "무" : "패"));
        if (result == 1)
            win++;
        else if (result == 0)
            draw++;
        else
            lose++;
    }
    print_result(win, draw, lose);
    return 0;
}

int get_user(void)
{
    int n;
    for (;;)
    {
        printf("1 가위, 2 바위, 3 보, 0 끝: ");
        if (scanf("%d", &n) != 1)
        {
            int c;
            while ((c = getchar()) != '\n' && c != EOF)
                ;
            if (c == EOF)
                return 0;
            printf("숫자를 입력하세요.\n");
            continue;
        }
        if (n >= 0 && n <= 3)
            return n;
        printf("0부터 3까지만 입력할 수 있습니다.\n");
    }
}

int get_computer(void)
{
    return rand() % 3 + 1;
}

int judge(int user, int computer)
{
    if (user == computer)
        return 0;
    if ((user == 1 && computer == 3) || (user == 2 && computer == 1) || (user == 3 && computer == 2))
        return 1;
    return -1;
}

void print_result(int win, int draw, int lose)
{
    printf("승 %d, 무 %d, 패 %d\n", win, draw, lose);
}
