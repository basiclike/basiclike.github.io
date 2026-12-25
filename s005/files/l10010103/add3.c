#include <stdio.h>

int add3(int a, int b, int c)
{
    int total = a + b;

    total = total + c;
    return total;
}

int main(void)
{
    int a = 1, b = 2, c = 3;
    int sum;

    a = 4;
    sum = add3(a, b, c);
    printf("a + b + c = %d\n", sum);
    return 0;
}
