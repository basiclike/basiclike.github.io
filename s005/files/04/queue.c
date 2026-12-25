/* 연결 리스트로 만든 큐를 눈으로 확인하는 파일
 * 빌드: gcc -std=c17 -Wall queue.c -o queue
 */
#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int row;
    int col;
    struct Node *pre;    /* 이 칸에 오기 직전의 칸 */
} Node;

typedef struct QItem {
    Node *loc;           /* 살펴볼 칸 */
    struct QItem *next;  /* 다음에 살펴볼 항목 */
} QItem;

Node *new_node(int row, int col, Node *pre)
{
    Node *n = malloc(sizeof *n);

    if (n == NULL)
    {
        return NULL;
    }
    n->row = row;
    n->col = col;
    n->pre = pre;
    return n;
}

int enqueue(QItem **head, QItem **tail, Node *loc)
{
    QItem *q = malloc(sizeof *q);

    if (q == NULL)
    {
        return 0;
    }
    q->loc = loc;
    q->next = NULL;
    if (*tail == NULL)
    {
        *head = q;              /* 비어 있었으면 맨 앞도 이 항목이다 */
    }
    else
    {
        (*tail)->next = q;
    }
    *tail = q;
    return 1;
}

Node *dequeue(QItem **head, QItem **tail)
{
    QItem *first = *head;
    Node *loc;

    if (first == NULL)
    {
        return NULL;
    }
    loc = first->loc;
    *head = first->next;
    if (*head == NULL)
    {
        *tail = NULL;           /* 마지막 하나를 꺼냈다 */
    }
    free(first);
    return loc;
}

void show(const char *title, QItem *head, QItem *tail)
{
    printf("[%s] head=%p tail=%p\n", title, (void *)head, (void *)tail);
    for (QItem *q = head; q != NULL; q = q->next)
    {
        printf("  %p: (%d, %d) next=%p\n", (void *)q, q->loc->row, q->loc->col, (void *)q->next);
    }
}

int main(void)
{
    QItem *head = NULL;
    QItem *tail = NULL;
    Node *start = new_node(1, 1, NULL);
    Node *right = new_node(1, 2, start);
    Node *down = new_node(2, 1, start);
    Node *cur;

    show("빈 큐", head, tail);
    enqueue(&head, &tail, start);
    enqueue(&head, &tail, right);
    enqueue(&head, &tail, down);
    show("셋을 넣은 뒤", head, tail);

    cur = dequeue(&head, &tail);
    printf("꺼낸 칸 (%d, %d)\n", cur->row, cur->col);
    show("하나를 꺼낸 뒤", head, tail);

    dequeue(&head, &tail);
    dequeue(&head, &tail);
    show("모두 꺼낸 뒤", head, tail);

    free(start);
    free(right);
    free(down);
    return 0;
}
