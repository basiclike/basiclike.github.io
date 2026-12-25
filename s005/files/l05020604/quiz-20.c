#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int has(int list[], int count, int n);
void make_secret(int secret[]);
void split(int number, int digits[]);
int read_guess(int tried[], int count);
void judge(int secret[], int guess[], int result[]);
void play(int secret[]);

int main(void)
{
    int secret[3] = {4, 1, 3};

    srand((unsigned)time(NULL));
    // 정답을 정해 두고 확인한다. 놀 때는 아래 줄의 //를 지운다
    // make_secret(secret);
    play(secret);
    return 0;
}

// 큰 흐름
void play(int secret[])
{
    int tried[7];
    int guess[3];
    int result[2];
    int count = 0;

    while (count < 7)
    {
        int number = read_guess(tried, count);
        tried[count] = number;
        count = count + 1;
        split(number, guess);
        judge(secret, guess, result);
        printf("%d 번째: 자리까지 %d 수만 %d\n", count, result[0], result[1]);
        if (result[0] == 3)
        {
            printf("열렸습니다\n");
            return;
        }
    }
    printf("잠겼습니다. 번호는 %d%d%d\n", secret[0], secret[1], secret[2]);
}

// 번호 정하기: 서로 다른 수 셋을 뽑아 담는다
void make_secret(int secret[])
{
    int count = 0;

    while (count < 3)
    {
        int n = rand() % 6 + 1;
        if (!has(secret, count, n))
        {
            secret[count] = n;
            count = count + 1;
        }
    }
}

// 번호 받기: 바른 번호가 나올 때까지 이 안에서 되돌아간다
int read_guess(int tried[], int count)
{
    int number;
    int digits[3];

    while (1)
    {
        printf("세 수(예: 135): ");
        if (scanf("%d", &number) != 1)
            number = 0;
        while (getchar() != '\n')
            ;
        split(number, digits);
        if (number < 100 || number > 999)
            printf("세 자리로 적으세요\n");
        else if (digits[0] < 1 || digits[0] > 6 || digits[1] < 1 || digits[1] > 6
                 || digits[2] < 1 || digits[2] > 6 || digits[0] == digits[1]
                 || digits[1] == digits[2] || digits[0] == digits[2])
            printf("1부터 6까지 서로 다른 수로 적으세요\n");
        else if (has(tried, count, number))
            printf("이미 넣은 번호입니다\n");
        else
            return number;
    }
}

// 견주기: 자리까지 맞은 개수를 result[0]에, 수만 맞은 개수를 result[1]에 담는다
void judge(int secret[], int guess[], int result[])
{
    result[0] = 0;
    result[1] = 0;
    for (int i = 0; i < 3; i++)
    {
        if (guess[i] == secret[i])
            result[0] = result[0] + 1;
        else if (has(secret, 3, guess[i]))
            result[1] = result[1] + 1;
    }
}

// 세 자리 수를 한 자리씩 나눠 담는다
void split(int number, int digits[])
{
    digits[0] = number / 100;
    digits[1] = number / 10 % 10;
    digits[2] = number % 10;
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
