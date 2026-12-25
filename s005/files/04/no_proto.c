#include <stdio.h>

int main(void)
{
    printf("%d\n", judge(1, 3));
    return 0;
}

int judge(int user, int computer)
{
    if (user == computer)
        return 0;
    if ((user == 1 && computer == 3) || (user == 2 && computer == 1) || (user == 3 && computer == 2))
        return 1;
    return -1;
}
