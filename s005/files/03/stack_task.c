/* 배열 스택으로 미로를 탐색하는 연습 파일
 * 빌드: gcc stack_task.c -o stack_task
 * 실행: ./stack_task maze.txt
 */
#include <stdio.h>

#define MAX_ROWS 20
#define MAX_COLS 40
#define STACK_MAX (MAX_ROWS * MAX_COLS)

typedef struct {
    int row, col;
} Point;

/* TODO: push와 pop
 * push: stack[*top]에 p를 넣고 *top을 1 늘린다.
 * pop: *top을 1 줄이고 그 자리의 좌표를 돌려준다. */
void push(Point stack[], int *top, Point p)
{
    (void)stack; (void)top; (void)p;
}

Point pop(Point stack[], int *top)
{
    (void)top;
    return stack[0];
}

/* 맵 파일 읽기(이 주제의 1강) */
int load_map(const char *name, char map[][MAX_COLS], int *rows, int *cols)
{
    FILE *fp = fopen(name, "r");
    if (fp == NULL)
        return 0;
    int c, r = 0, col = 0;
    *cols = 0;
    while ((c = fgetc(fp)) != EOF)
    {
        if (c == '\r')
            continue;
        if (c == '\n')
        {
            if (col > *cols)
                *cols = col;
            r++;
            col = 0;
            if (r == MAX_ROWS)
                break;
            continue;
        }
        if (col < MAX_COLS - 1)
            map[r][col++] = (char)c;
    }
    if (col > 0)
        r++;
    *rows = r;
    fclose(fp);
    return 1;
}

int main(int argc, char *argv[])
{
    const char *name = (argc > 1) ? argv[1] : "maze.txt";
    char map[MAX_ROWS][MAX_COLS] = {0};
    int rows, cols;
    if (!load_map(name, map, &rows, &cols))
    {
        printf("%s 파일을 열지 못했습니다.\n", name);
        return 1;
    }

    const int dr[4] = {1, 0, -1, 0};   /* 남, 서, 북, 동 */
    const int dc[4] = {0, -1, 0, 1};
    Point stack[STACK_MAX];
    int top = 0;
    int moves = 0, backs = 0;

    for (int r = 0; r < rows; r++)
        for (int c = 0; c < cols; c++)
            if (map[r][c] == 'S')
                push(stack, &top, (Point){r, c});

    while (top > 0)
    {
        Point cur = stack[top - 1];
        int found = 0;
        for (int d = 0; d < 4; d++)
        {
            int r = cur.row + dr[d], c = cur.col + dc[d];
            if (r < 0 || r >= rows || c < 0 || c >= cols)
                continue;
            if (map[r][c] == 'G')
            {
                found = 2;
                break;
            }
            if (map[r][c] == '.')
            {
                map[r][c] = '*';
                push(stack, &top, (Point){r, c});
                moves++;
                found = 1;
                break;
            }
        }
        if (found == 2)
            break;
        if (!found)
        {
            Point back = pop(stack, &top);
            if (map[back.row][back.col] == '*')
                map[back.row][back.col] = 'x';
            backs++;
        }
    }

    for (int r = 0; r < rows; r++)
        printf("%s\n", map[r]);
    printf("스택에 남은 좌표: %d개\n", top);
    printf("앞으로 간 횟수: %d, 되돌아간 횟수: %d\n", moves, backs);
    return 0;
}
