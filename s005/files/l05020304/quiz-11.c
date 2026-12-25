#include <stdio.h>

int main(void)
{
    int rows;
    // 좌석 번호는 1에서 시작해 끝까지 이어진다
    int seat = 1;

    // 줄 수를 받는다
    printf("줄 수: ");
    scanf("%d", &rows);
    // 줄마다 되풀이한다
    for (int row = 1; row <= rows; row++)
    {
        // 한 줄 채우기: 자리마다 번호를 붙인다
        for (int place = 1; place <= row + 2; place++)
        {
            printf("%d ", seat);
            seat = seat + 1;
        }
        // 한 줄을 마치고 줄을 바꾼다
        printf("\n");
    }
    return 0;
}
