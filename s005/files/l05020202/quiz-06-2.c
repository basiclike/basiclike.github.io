#include <stdio.h>

int main(void)
{
    int height, age;
    char adult;

    // 키, 나이, 보호자가 있는지를 받는다
    printf("키(cm): ");
    scanf("%d", &height);
    printf("나이: ");
    scanf("%d", &age);
    printf("보호자와 함께인가(y/n): ");
    scanf(" %c", &adult);
    // 키는 꼭 맞고, 나이와 보호자는 하나만 맞으면 된다
    if (height >= 120 && (age >= 10 || adult == 'y'))
        printf("탈 수 있음\n");
    else
        printf("탈 수 없음\n");
    return 0;
}
