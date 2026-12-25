#include <stdio.h>

int main()
{
    printf("Hello, C World!\n");

    printf("__STDC_VERSION__ = %ld\n", __STDC_VERSION__);

    int a = 1, b = 2, c = 3;
    a = 4;

    printf("a + b + c = %d\n", a + b + c);

    return 0;
}
