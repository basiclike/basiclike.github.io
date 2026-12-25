/* can_move의 답을 여섯 칸으로 시험하는 파일
 * 빌드: gcc -std=c17 -Wall bounds.c -o bounds
 */
#include <stdio.h>

#define MAX_COLS 40

/* (row, col)로 갈 수 있으면 1, 맵 밖이거나 벽이면 0을 돌려준다 */
int can_move(char map[][MAX_COLS], int rows, int cols, int row, int col)
{
    /* TODO: can_move. 지금은 어디로든 갈 수 있다고 답한다 */
    (void)map; (void)rows; (void)cols; (void)row; (void)col;
    return 1;
}

int main(void)
{
    char map[3][MAX_COLS] = {"#####", "#S.G#", "#####"};
    int tests[6][2] = {{1, 2}, {0, 1}, {-1, 1}, {1, -1}, {3, 1}, {1, 5}};

    for (int i = 0; i < 6; i++)
    {
        int row = tests[i][0];
        int col = tests[i][1];

        printf("(%d, %d) %s\n", row, col, can_move(map, 3, 5, row, col) ? "이동" : "막힘");
    }
    return 0;
}
