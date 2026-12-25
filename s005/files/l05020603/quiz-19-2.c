#include <stdio.h>

int is_leap(int year);
int days_in(int year, int month);
int first_weekday(int year, int month);
void show(int year, int month, int star);

int main(void)
{
    int year, month, pay;

    printf("연: ");
    scanf("%d", &year);
    printf("월: ");
    scanf("%d", &month);
    printf("결제일: ");
    scanf("%d", &pay);
    // 별표를 붙일 날 정하기
    int last = days_in(year, month);
    if (pay > last)
        pay = last;
    show(year, month, pay);
    return 0;
}

// 달력 그리기
void show(int year, int month, int star)
{
    int place = first_weekday(year, month);

    printf("Sun Mon Tue Wed Thu Fri Sat \n");
    for (int i = 0; i < place; i++)
        printf("    ");
    for (int day = 1; day <= days_in(year, month); day++)
    {
        char mark = ' ';
        if (day == star)
            mark = '*';
        printf("%3d%c", day, mark);
        place = place + 1;
        if (place % 7 == 0)
            printf("\n");
    }
    printf("\n");
}

// 윤년 판단: 윤년이면 1, 아니면 0
int is_leap(int year)
{
    return year % 400 == 0 || (year % 4 == 0 && year % 100 != 0);
}

// 그달의 날수
int days_in(int year, int month)
{
    if (month == 2)
    {
        if (is_leap(year))
            return 29;
        return 28;
    }
    if (month == 4 || month == 6 || month == 9 || month == 11)
        return 30;
    return 31;
}

// 첫날의 요일 (0이면 일요일)
int first_weekday(int year, int month)
{
    int days = 0;

    for (int y = 1; y < year; y++)
        days = days + 365 + is_leap(y);
    for (int m = 1; m < month; m++)
        days = days + days_in(year, m);
    return (days + 1) % 7;
}
