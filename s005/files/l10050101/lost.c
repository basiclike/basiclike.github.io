/* 멈추기 전에 찍은 글자가 화면에 나오는지 보는 파일
 * 빌드: gcc -std=c17 -Wall lost.c -o lost
 */
#include <stdio.h>

int main(void)
{
    int *p = NULL;

    printf("맵을 열었습니다.\n");
    printf("맵을 읽는 중");
    *p = 1;                     /* 여기서 멈춘다 */
    printf("맵을 다 읽었습니다.\n");
    return 0;
}
