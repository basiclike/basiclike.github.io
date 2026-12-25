#include <stdio.h>

int main(void)
{
    int n;
    int found = 0;

    // 인원을 받는다
    printf("인원(2명 이상): ");
    scanf("%d", &n);
    // 줄 수를 2부터 넣어 본다
    for (int rows = 2; rows < n; rows++)
    {
        // 나누어떨어지면 적어 두고 반복에서 나간다
        if (n % rows == 0)
        {
            found = rows;
            break;
        }
    }
    // 어느 길로 나왔는지 묻는다
    if (found == 0)
        printf("한 줄로만 설 수 있음\n");
    else
        printf("%d 줄로 %d 명씩\n", found, n / found);
    return 0;
}
