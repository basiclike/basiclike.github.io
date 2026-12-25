#include <stdio.h>

int main(void)
{
    // 번호순으로 꽂힌 책과 찾는 번호를 준비한다
    int books[10] = {104, 118, 126, 141, 157, 163, 178, 190, 205, 212};
    int key;
    printf("책 번호: ");
    scanf("%d", &key);
    int low = 0;
    int high = 9;
    int count = 0;
    int place = -1;
    // 남은 책이 있고 아직 찾지 못한 동안 되풀이한다
    while (low <= high && place == -1)
    {
        // 가운데 책을 펼친다
        int mid = (low + high) / 2;
        count = count + 1;
        if (books[mid] == key)
            place = mid;
        // 더 뒤에 있으면 첫 칸을, 더 앞에 있으면 끝 칸을 옮긴다
        else if (books[mid] < key)
            low = mid + 1;
        else
            high = mid - 1;
    }
    // 멈춘 까닭에 따라 답한다
    if (place == -1)
        printf("없는 책, %d 번 펼침\n", count);
    else
        printf("%d 째 책, %d 번 펼침\n", place + 1, count);
    return 0;
}
