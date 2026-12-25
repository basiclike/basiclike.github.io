#include <stdio.h>
#include <string.h>

int main(void)
{
    char mark[4] = "G";
    char name[4];

    strcpy(name, "maze");   /* 다섯 바이트를 네 칸에 넣는다 */
    printf("name = %s\n", name);
    printf("mark = %s\n", mark);
    return 0;
}
