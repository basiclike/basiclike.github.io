#include <stdio.h>

int main(void)
{
    // 대기 줄과 내 번호를 준비한다
    int wait[5] = {31, 27, 35, 29, 33};
    int key;
    printf("내 번호: ");
    scanf("%d", &key);
    int i = 0;
    // 줄이 남았고 내 번호가 아닌 동안 다음 칸으로 간다
    while (i < 5 && wait[i] != key)
        i = i + 1;
    // 멈춘 까닭을 묻는다
    if (i == 5)
        printf("줄에 없음\n");
    else
        printf("앞에 %d 명\n", i);
    return 0;
}
