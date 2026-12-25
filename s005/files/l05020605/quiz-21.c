#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int ask(const char *message, int low, int high);
int has(int list[], int count, int n);
void fill(int numbers[], int count);
void pick(int numbers[]);
int pay(int price);
int is_leap(int year);
int days_in(int year, int month);
int weekday(int date[]);
void add_days(int date[], int days);
void today(int now[]);
void receipt(int tickets[], int count, int change, int now[]);
void kiosk(int now[]);

int main(void)
{
    // 연, 월, 일, 시, 분. 결과를 맞춰 보려고 산 날을 정해 두었다
    int now[5] = {2021, 5, 18, 20, 28};

    srand((unsigned)time(NULL));
    // 지금 시각으로 하려면 아래 줄의 //를 지운다
    // today(now);
    kiosk(now);
    return 0;
}

// 큰 흐름: 첫째 장 (입력은 ask가 맡는다)
void kiosk(int now[])
{
    int tickets[30];    // 한 장에 여섯 칸씩 다섯 장
    int numbers[6];
    int count = ask("몇 장을 사시겠어요(1~5): ", 1, 5);

    for (int i = 0; i < count; i++)
    {
        pick(numbers);
        for (int j = 0; j < 6; j++)
            tickets[i * 6 + j] = numbers[j];
    }
    int change = pay(count * 1000);
    receipt(tickets, count, change, now);
}

// 장수 정하기: 범위를 벗어나면 다시 묻는다
int ask(const char *message, int low, int high)
{
    int n;

    while (1)
    {
        printf("%s", message);
        if (scanf("%d", &n) != 1)
            n = low - 1;
        while (getchar() != '\n')
            ;
        if (n >= low && n <= high)
            return n;
        printf("%d 부터 %d 사이의 수를 넣으세요\n", low, high);
    }
}

// 번호 고르기: 둘째 장
void pick(int numbers[])
{
    int mode = ask("1 자동  2 반자동  3 수동: ", 1, 3);
    int count = 0;

    while (mode != 1 && count < 6)
    {
        int n = ask("번호(0은 나머지 자동): ", 0, 45);
        if (n == 0 && mode == 2)
            break;
        else if (n == 0)
            printf("수동은 여섯 개를 모두 골라야 합니다\n");
        else if (has(numbers, count, n))
            printf("이미 고른 번호입니다\n");
        else
        {
            numbers[count] = n;
            count = count + 1;
        }
    }
    fill(numbers, count);
}

// 여섯 개까지 겹치지 않게 채우기
void fill(int numbers[], int count)
{
    while (count < 6)
    {
        int n = rand() % 45 + 1;
        if (!has(numbers, count, n))
        {
            numbers[count] = n;
            count = count + 1;
        }
    }
}

// 담긴 것 가운데 n이 있으면 1, 없으면 0을 돌려준다
int has(int list[], int count, int n)
{
    for (int i = 0; i < count; i++)
    {
        if (list[i] == n)
            return 1;
    }
    return 0;
}

// 돈 받기: 모자라면 앞에 넣은 돈 위에 쌓는다
int pay(int price)
{
    int total = 0;

    while (total < price)
    {
        printf("남은 금액 %d\n", price - total);
        total = total + ask("넣을 돈: ", 1, 100000);
    }
    return total - price;
}

// 날짜 구하기: 하루씩 넘기며 달과 해를 고친다
void add_days(int date[], int days)
{
    for (int i = 0; i < days; i++)
    {
        date[2] = date[2] + 1;
        if (date[2] > days_in(date[0], date[1]))
        {
            date[2] = 1;
            date[1] = date[1] + 1;
        }
        if (date[1] > 12)
        {
            date[1] = 1;
            date[0] = date[0] + 1;
        }
    }
}

// 요일 (0이면 일요일)
int weekday(int date[])
{
    int days = date[2];

    for (int y = 1; y < date[0]; y++)
        days = days + 365 + is_leap(y);
    for (int m = 1; m < date[1]; m++)
        days = days + days_in(date[0], m);
    return days % 7;
}

// 윤년이면 1, 아니면 0
int is_leap(int year)
{
    return year % 400 == 0 || (year % 4 == 0 && year % 100 != 0);
}

// 그달의 날수
int days_in(int year, int month)
{
    if (month == 2)
        return 28 + is_leap(year);
    if (month == 4 || month == 6 || month == 9 || month == 11)
        return 30;
    return 31;
}

// 지금 시각: 1970년 1월 1일부터 지난 초를 날과 시와 분으로 나눈다
void today(int now[])
{
    // time은 세계 표준시로 센다. 한국은 9시간 빠르다
    long long seconds = (long long)time(NULL) + 9 * 60 * 60;

    now[0] = 1970;
    now[1] = 1;
    now[2] = 1;
    add_days(now, (int)(seconds / (24 * 60 * 60)));
    now[3] = (int)(seconds / (60 * 60) % 24);
    now[4] = (int)(seconds / 60 % 60);
}

// 영수증 내기
void receipt(int tickets[], int count, int change, int now[])
{
    int date[3] = {now[0], now[1], now[2]};

    printf("------- Lotto 6/45 -------\n");
    printf("산 날   : %04d/%02d/%02d %02d:%02d\n", now[0], now[1], now[2], now[3], now[4]);
    // 추첨일은 그 주의 토요일이다
    add_days(date, 6 - weekday(date));
    printf("추첨일  : %04d/%02d/%02d\n", date[0], date[1], date[2]);
    // 지급기한은 추첨일에서 365일 뒤이다
    add_days(date, 365);
    printf("지급기한: %04d/%02d/%02d\n", date[0], date[1], date[2]);
    for (int i = 0; i < count; i++)
    {
        for (int j = 0; j < 6; j++)
            printf("%4d", tickets[i * 6 + j]);
        printf("\n");
    }
    printf("금액 %d 원  잔돈 %d 원\n", count * 1000, change);
}
