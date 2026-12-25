#include <stdio.h>

int limit = 3;

int count(void)
{
    static int total = 0;

    total++;
    return total;
}

int main(void)
{
    int i = 0;
    int scores[3] = {80, 92, 75};

    printf("main   %p\n", (void *)main);
    printf("count  %p\n", (void *)count);
    printf("limit  %p\n", (void *)&limit);
    printf("i      %p\n", (void *)&i);
    printf("scores %p\n", (void *)scores);
    printf("%d %d %d\n", limit, count(), scores[0]);
    return 0;
}
