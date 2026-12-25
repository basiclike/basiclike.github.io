#include <stdio.h>

typedef struct {
    int row;
    int col;
} Point;

Point *bad_point(int row, int col)
{
    Point p = {row, col};

    return &p;
}

int main(void)
{
    Point *goal = bad_point(7, 9);

    printf("(%d, %d)\n", goal->row, goal->col);
    printf("(%d, %d)\n", goal->row, goal->col);
    return 0;
}
