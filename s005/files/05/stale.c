#include <stdio.h>

void first(void)
{
    int a = 777;

    printf("first  %d\n", a);
}

void second(void)
{
    int b;

    printf("second %d\n", b);
}

int main(void)
{
    first();
    second();
    return 0;
}
