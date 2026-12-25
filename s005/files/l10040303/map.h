#ifndef MAP_H
#define MAP_H

#define MAX_ROWS 20
#define MAX_COLS 40

/* 맵 파일을 읽어 map에 담는다. 성공하면 1, 담지 못하면 까닭을 찍고 0 */
int load_map(const char *name, char map[][MAX_COLS], int *rows, int *cols);

/* (row, col)이 맵 안이고 벽이 아니면 1 */
int can_move(char map[][MAX_COLS], int rows, int cols, int row, int col);

/* 맵에서 ch가 처음 나오는 칸을 찾아 *row, *col에 쓴다. 찾으면 1 */
int find_cell(char map[][MAX_COLS], int rows, int cols, char ch, int *row, int *col);

#endif
