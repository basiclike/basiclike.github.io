/* 화면을 다시 그리는 두 방법을 견주는 연습 파일
 * 빌드: gcc -std=gnu17 -Wall redraw_task.c -o redraw_task
 * 실행: ./redraw_task all   전부 지우고 다시 그린다
 *       ./redraw_task       바뀐 칸만 그린다
 */
#include <stdio.h>
#include <string.h>

#ifdef _WIN32
#include <windows.h>
#else
#include <unistd.h>
#endif

#define ROWS 5
#define COLS 11

void move_cursor(int row, int col)
{
    /* 화면의 행과 열은 1부터 센다. 맵의 한 칸은 화면에서 두 글자이다. */
    printf("\033[%d;%dH", row + 1, col * 2 + 1);
}

void draw_cell(char ch)
{
    switch (ch)
    {
    case '#':
        printf("\033[100m  \033[0m");      /* 회색 배경에 빈칸 둘 */
        break;
    case '@':
        printf("\033[30;46m@@\033[0m");    /* 청록 배경에 검은 글자 */
        break;
    default:
        printf("  ");
        break;
    }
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
    printf("\033[2J\033[?25l");             /* 화면을 지우고 커서를 숨긴다 */
}

/* 화면을 모두 지우고 전부 그린다. 그린 칸의 수를 돌려준다. */
int redraw_all(char now[][COLS + 1])
{
    int count = 0;

    printf("\033[2J");
    fflush(stdout);
    for (int r = 0; r < ROWS; r++)
    {
        for (int c = 0; c < COLS; c++)
        {
            move_cursor(r, c);
            draw_cell(now[r][c]);
            count++;
        }
    }
    fflush(stdout);
    return count;
}

/* 화면에 있는 것(shown)과 다른 칸만 그린다. 그린 칸의 수를 돌려준다. */
int redraw(char now[][COLS + 1], char shown[][COLS + 1])
{
    /* TODO: redraw */
    (void)now; (void)shown;
    return 0;
}

int main(int argc, char *argv[])
{
    char now[ROWS][COLS + 1] = {
        "###########",
        "#@........#",
        "#.#######.#",
        "#.........#",
        "###########",
    };
    char shown[ROWS][COLS + 1] = {0};
    int all = (argc > 1 && strcmp(argv[1], "all") == 0);
    int count = 0;

    screen_init();
    for (int c = 1; c <= 9; c++)
    {
        if (c > 1)
        {
            now[1][c - 1] = '.';
            now[1][c] = '@';
        }
        count = all ? redraw_all(now) : redraw(now, shown);
        pause_ms(200);
    }
    move_cursor(ROWS + 1, 0);
    printf("\033[?25h마지막에 그린 칸: %d개\n", count);
    return 0;
}
