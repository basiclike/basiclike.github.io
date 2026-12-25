#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int row;
    int col;
} Point;

int main(void)
{
    Point *p = NULL;
    for (int i = 0; i < 3; i++)
    {
        p = malloc(sizeof *p);      /* 앞에서 만든 좌표의 주소를 덮어쓴다 */
        if (p == NULL)
            return 1;
        p->row = i;
        p->col = i;
    }
    printf("마지막 좌표: (%d, %d)\n", p->row, p->col);
    free(p);
    return 0;
}
