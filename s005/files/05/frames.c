#include <stdio.h>

void b(void)
{
    int nb = 2;

    printf("b, nb = %d\n", nb);
}

void c(void)
{
    int nc = 3;

    printf("c, nc = %d\n", nc);
}

void a(void)
{
    int na = 1;

    printf("a 시작, na = %d\n", na);
    b();
    c();
    printf("a 끝\n");
}

int main(void)
{
    printf("main 시작\n");
    a();
    printf("main 끝\n");
    return 0;
}
