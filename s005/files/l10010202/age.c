#include <stdio.h>

int main(void)
{
    int age;
    char ch;

    printf("나이: ");
    scanf("%d", &age);
    printf("좋아하는 글자 하나: ");
    scanf("%c", &ch);
    printf("\n나이 %d, 글자 번호 %d\n", age, ch);
    return 0;
}
