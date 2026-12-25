#include <stdio.h>
#include <limits.h>

int bigger(int n)
{
    return n + 1 > n;
}

int main(void)
{
    int n = INT_MAX;

    printf("%d\n", n + 1);
    printf("%d\n", bigger(n));
    return 0;
}
