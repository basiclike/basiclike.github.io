#include <stdio.h>

int is_leap(int year);
int days_in(int year, int month);
int first_weekday(int year, int month);

// 답을 아는 값을 넣어 아래쪽 세 기능을 확인한다
int main(void)
{
    printf("1900년은 윤년인가: %d  2000년은: %d\n", is_leap(1900), is_leap(2000));
    printf("2027년 2월의 날수: %d\n", days_in(2027, 2));
    printf("1년 1월 1일의 요일: %d\n", first_weekday(1, 1));
    return 0;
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
