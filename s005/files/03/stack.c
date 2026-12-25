/* 배열 스택으로 미로를 찾는 파일
 * 빌드: gcc -std=gnu17 -Wall stack.c -o stack
 * 실행: ./stack maze.txt          결과만 찍는다
 *       ./stack maze.txt --show   한 걸음씩 보여 준다
 */
#include <stdio.h>
#include <string.h>

#ifdef _WIN32
#include <windows.h>
#else
#include <unistd.h>
#endif

#define MAX_ROWS 20
#define MAX_COLS 40
#define STACK_MAX (MAX_ROWS * MAX_COLS)

typedef struct {
    int row;
    int col;
} Point;

/* top은 쌓인 개수이면서 다음에 넣을 칸의 번호이다 */
void push(Point stack[], int *top, Point p)
{
    stack[*top] = p;
    (*top)++;
}

Point pop(Point stack[], int *top)
{
    (*top)--;
    return stack[*top];
}

int load_map(const char *name, char map[][MAX_COLS], int *rows, int *cols)
{
    FILE *fp = fopen(name, "r");
    int c;
    int r = 0;
    int col = 0;

    if (fp == NULL)
    {
        printf("%s 파일을 열지 못했습니다.\n", name);
        return 0;
    }
    *cols = 0;
    while ((c = fgetc(fp)) != EOF)
    {
        if (c == '\r')
        {
            continue;
        }
        if (c == '\n')
        {
            if (col > 0)
            {
                r++;
                col = 0;
            }
            continue;
        }
        if (r == MAX_ROWS || col == MAX_COLS - 1)
        {
            printf("맵이 너무 큽니다. %d행 %d열까지 담습니다.\n", MAX_ROWS, MAX_COLS - 1);
            fclose(fp);
            return 0;
        }
        map[r][col] = (char)c;
        col++;
        if (col > *cols)
        {
            *cols = col;
        }
    }
    if (col > 0)
    {
        r++;
    }
    *rows = r;
    fclose(fp);
    return 1;
}

int find_cell(char map[][MAX_COLS], int rows, int cols, char ch, int *row, int *col)
{
    for (int r = 0; r < rows; r++)
    {
        for (int c = 0; c < cols; c++)
        {
            if (map[r][c] == ch)
            {
                *row = r;
                *col = c;
                return 1;
            }
        }
    }
    return 0;
}

void pause_ms(int ms)
{
#ifdef _WIN32
    Sleep(ms);
#else
    usleep(ms * 1000);
#endif
}

void screen_init(void)
{
#ifdef _WIN32
    HANDLE out = GetStdHandle(STD_OUTPUT_HANDLE);
    DWORD mode = 0;

    if (GetConsoleMode(out, &mode))
    {
        SetConsoleMode(out, mode | ENABLE_VIRTUAL_TERMINAL_PROCESSING);
    }
    SetConsoleOutputCP(CP_UTF8);
#endif
    printf("\033[2J");
}

/* 왼쪽 위로 돌아가 맵을 덮어 쓴다 */
void show_map(char map[][MAX_COLS], int rows)
{
    printf("\033[1;1H");
    for (int r = 0; r < rows; r++)
    {
        for (int c = 0; map[r][c] != '\0'; c++)
        {
            switch (map[r][c])
            {
            case '*':
                printf("\033[33m*\033[0m");
                break;
            case 'x':
                printf("\033[31mx\033[0m");
                break;
            default:
                putchar(map[r][c]);
                break;
            }
        }
        printf("\n");
    }
    fflush(stdout);
    pause_ms(200);
}

int main(int argc, char *argv[])
{
    /* 살피는 순서: 남, 서, 북, 동 */
    const int dr[4] = {1, 0, -1, 0};
    const int dc[4] = {0, -1, 0, 1};
    const char *name = "maze.txt";
    char map[MAX_ROWS][MAX_COLS] = {0};
    Point stack[STACK_MAX];
    Point start;
    int top = 0;
    int rows;
    int cols;
    int backs = 0;
    int arrived = 0;
    int show = 0;

    for (int i = 1; i < argc; i++)
    {
        if (strcmp(argv[i], "--show") == 0)
        {
            show = 1;
        }
        else
        {
            name = argv[i];
        }
    }
    if (!load_map(name, map, &rows, &cols))
    {
        return 1;
    }
    if (!find_cell(map, rows, cols, 'S', &start.row, &start.col))
    {
        printf("출발점 S가 없습니다.\n");
        return 1;
    }
    if (show)
    {
        screen_init();
    }

    push(stack, &top, start);
    while (top > 0 && !arrived)
    {
        Point cur = stack[top - 1];         /* 맨 위가 지금 서 있는 칸이다 */
        int moved = 0;

        for (int d = 0; d < 4 && !moved && !arrived; d++)
        {
            Point next = {cur.row + dr[d], cur.col + dc[d]};

            if (next.row < 0 || next.row >= rows || next.col < 0 || next.col >= cols)
            {
                continue;
            }
            if (map[next.row][next.col] == 'G')
            {
                arrived = 1;
            }
            else if (map[next.row][next.col] == '.')
            {
                map[next.row][next.col] = '*';
                push(stack, &top, next);
                moved = 1;
            }
        }
        if (!moved && !arrived)
        {
            Point back = pop(stack, &top);  /* 갈 곳이 없으면 되돌아간다 */

            if (map[back.row][back.col] == '*')
            {
                map[back.row][back.col] = 'x';
            }
            backs++;
        }
        if (show)
        {
            show_map(map, rows);
        }
    }

    if (!show)
    {
        for (int r = 0; r < rows; r++)
        {
            printf("%s\n", map[r]);
        }
    }
    if (arrived)
    {
        printf("출구까지 %d칸 이동, 되돌아간 횟수 %d번\n", top, backs);
    }
    else
    {
        printf("길이 없습니다.\n");
    }
    return 0;
}
