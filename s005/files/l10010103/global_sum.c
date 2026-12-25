#include <stdio.h>

int global_sum = 1;

int main()
{
    printf("Hello, C World!\n");

    printf("__STDC_VERSION__ = %ld\n", __STDC_VERSION__);

    int a = 1, b = 2, c = 3;
    a = 4;
    global_sum = a + b + c;

    printf("a + b + c = %d\n", global_sum);

    return 0;
}
