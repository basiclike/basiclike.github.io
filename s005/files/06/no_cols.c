#include <stdio.h>

int count_walls(char map[][], int rows)    /* 열 수를 비워 두었다 */
{
    int walls = 0;
    for (int r = 0; r < rows; r++)
        for (int c = 0; c < 5; c++)
            if (map[r][c] == '#')
                walls++;
    return walls;
}

int main(void)
{
    char map[3][5] = {"#S..", "#.#.", "#..G"};
    printf("벽의 수: %d\n", count_walls(map, 3));
    return 0;
}
