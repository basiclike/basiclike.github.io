#include <stdio.h>
#include "score.h"
#include "result.h"

int main(void)
{
    struct Score s = {1, 0, 2};

    printf("%d\n", s.win);
    return 0;
}
