#include <stdio.h>

int main(void)
{
    int sum = 0;
    int last = 0;

    for (int i = 1; i <= 100; i++)
    {
        sum += i;
        last = i;
    }
    printf("sum = %d, last = %d\n", sum, last);
    return 0;
}
