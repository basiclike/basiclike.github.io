#include <stdio.h>

int read_menu(void);
void split_bill(void);
void end_time(void);
void discount(void);

// 큰 흐름: 번호를 고르고 고른 기능을 부른다
int main(void)
{
    int menu = read_menu();

    while (menu != 0)
    {
        if (menu == 1)
            split_bill();
        else if (menu == 2)
            end_time();
        else if (menu == 3)
            discount();
        else
            printf("없는 번호입니다\n");
        menu = read_menu();
    }
    printf("끝\n");
    return 0;
}

// 번호 고르기: 숫자가 아니면 없는 번호 -1로 바꿔 돌려준다
int read_menu(void)
{
    int menu;

    printf("1 나눠 내기, 2 끝나는 시각, 3 할인, 0 끝: ");
    if (scanf("%d", &menu) != 1)
        menu = -1;
    // 줄에 남은 글자를 버린다
    while (getchar() != '\n')
        ;
    return menu;
}

// 나눠 내기
void split_bill(void)
{
    int total = 0, people = 0;

    printf("합계: ");
    scanf("%d", &total);
    printf("사람 수: ");
    scanf("%d", &people);
    if (people <= 0)
        printf("사람 수는 1 이상이어야 합니다\n");
    else
        printf("한 사람 %d 남는 돈 %d\n", total / people, total % people);
}

// 끝나는 시각
void end_time(void)
{
    int h = 0, m = 0, run = 0;

    printf("시작 시: ");
    scanf("%d", &h);
    printf("시작 분: ");
    scanf("%d", &m);
    printf("걸리는 시간(분): ");
    scanf("%d", &run);
    int total = h * 60 + m + run;
    printf("%d 시 %d 분\n", total / 60 % 24, total % 60);
}

// 할인한 값
void discount(void)
{
    int price = 0, rate = 0;

    printf("정가: ");
    scanf("%d", &price);
    printf("할인율(%%): ");
    scanf("%d", &rate);
    printf("할인한 값 %d\n", price * (100 - rate) / 100);
}
