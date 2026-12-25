#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int row;
    int col;
} Point;

int main(void)
{
    Point *p = malloc(sizeof *p);
    if (p == NULL)
        return 1;
    p->row = 7;
    p->col = 9;
    free(p);
    printf("해제한 뒤의 row: %d\n", p->row);   /* 해제한 메모리를 다시 읽는다 */
    return 0;
}
