#include <stdio.h>

int main(void)
{
    printf("%d\n", max_of(3, 7));
    return 0;
}

int max_of(int a, int b)
{
    if (a > b)
    {
        return a;
    }
    return b;
}
