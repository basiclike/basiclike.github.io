/* 맵 파일을 읽어 2차원 배열에 담는 연습 파일
 * 빌드: gcc -std=c17 -Wall map_task.c -o map_task
 * 실행: ./map_task maze.txt
 */
#include <stdio.h>

#define MAX_ROWS 20
#define MAX_COLS 40

/* 맵 파일 name을 읽어 한 줄을 map의 한 행에 담는다.
 * 읽은 행의 수와 가장 긴 행의 글자 수를 *rows와 *cols에 쓴다.
 * 성공하면 1을, 담지 못하면 까닭을 찍고 0을 돌려준다. */
int load_map(const char *name, char map[][MAX_COLS], int *rows, int *cols)
{
    /* TODO: load_map */
    (void)name; (void)map;
    *rows = 0;
    *cols = 0;
    return 0;
}

int main(int argc, char *argv[])
{
    const char *name = "maze.txt";
    char map[MAX_ROWS][MAX_COLS] = {0};
    int rows;
    int cols;

    if (argc > 1)
    {
        name = argv[1];
    }
    if (!load_map(name, map, &rows, &cols))
    {
        return 1;
    }
    printf("%d행 %d열\n", rows, cols);
    for (int r = 0; r < rows; r++)
    {
        printf("%s\n", map[r]);
    }
    return 0;
}
