/* 키로 움직이는 미로(연습 파일)
 * 빌드: gcc -std=gnu17 -Wall move_task.c -o move_task
 * 실행: ./move_task maze.txt   (w a s d로 이동, q로 끝)
 */
#include <stdio.h>
#include <string.h>

#ifdef _WIN32
#include <conio.h>
#include <windows.h>
#else
#include <termios.h>
#include <unistd.h>
#endif

#define MAX_ROWS 20
#define MAX_COLS 40

/* ---- 키 받기: 운영체제마다 다르다 ---- */
#ifdef _WIN32
int read_key(void)
{
    return _getch();
}
#else
int read_key(void)
{
    struct termios before;
    struct termios now;
    int key;

    tcgetattr(STDIN_FILENO, &before);
    now = before;
    now.c_lflag &= ~(ICANON | ECHO);        /* Enter를 기다리지 않고, 화면에 찍지 않는다 */
    tcsetattr(STDIN_FILENO, TCSANOW, &now);
    key = getchar();
    tcsetattr(STDIN_FILENO, TCSANOW, &before);
    return key;
}
#endif

/* ---- 화면 그리기 ---- */
void move_cursor(int row, int col)
{
    printf("\033[%d;%dH", row + 1, col * 2 + 1);
}

void draw_cell(char ch)
{
    switch (ch)
    {
    case '#':
        printf("\033[100m  \033[0m");
        break;
    case '@':
        printf("\033[30;46m@@\033[0m");
        break;
    case 'G':
        printf("\033[30;42mGG\033[0m");
        break;
    default:
        printf("  ");
        break;
    }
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
    printf("\033[2J\033[?25l");
}

void redraw(char now[][MAX_COLS], char shown[][MAX_COLS], int rows, int cols)
{
    for (int r = 0; r < rows; r++)
    {
        for (int c = 0; c < cols; c++)
        {
            if (shown[r][c] != now[r][c])
            {
                move_cursor(r, c);
                draw_cell(now[r][c]);
                shown[r][c] = now[r][c];
            }
        }
    }
    move_cursor(rows + 1, 0);
    fflush(stdout);
}

/* ---- 맵 읽기 ---- */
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

/* (row, col)로 갈 수 있으면 1, 맵 밖이거나 벽이면 0을 돌려준다 */
int can_move(char map[][MAX_COLS], int rows, int cols, int row, int col)
{
    /* TODO: can_move. 지금은 어디로든 갈 수 있다고 답한다 */
    (void)map; (void)rows; (void)cols; (void)row; (void)col;
    return 1;
}

int main(int argc, char *argv[])
{
    const char *name = "maze.txt";
    char map[MAX_ROWS][MAX_COLS] = {0};
    char now[MAX_ROWS][MAX_COLS];
    char shown[MAX_ROWS][MAX_COLS] = {0};
    int rows;
    int cols;
    int row;
    int col;

    if (argc > 1)
    {
        name = argv[1];
    }
    if (!load_map(name, map, &rows, &cols))
    {
        return 1;
    }
    if (!find_cell(map, rows, cols, 'S', &row, &col))
    {
        printf("출발점 S가 없습니다.\n");
        return 1;
    }

    screen_init();
    while (map[row][col] != 'G')
    {
        int next_row = row;
        int next_col = col;
        int key;

        memcpy(now, map, sizeof now);
        now[row][col] = '@';
        redraw(now, shown, rows, cols);

        key = read_key();
        if (key == 'q' || key == EOF)
        {
            break;
        }
        switch (key)
        {
        case 'w':
            next_row--;
            break;
        case 's':
            next_row++;
            break;
        case 'a':
            next_col--;
            break;
        case 'd':
            next_col++;
            break;
        }
        if (can_move(map, rows, cols, next_row, next_col))
        {
            row = next_row;
            col = next_col;
        }
    }
    move_cursor(rows + 1, 0);
    printf("\033[?25h");
    if (map[row][col] == 'G')
    {
        printf("도착했습니다!\n");
    }
    return 0;
}
