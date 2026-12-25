/* 연결 리스트로 만드는 큐 연습 파일
 * 빌드: gcc queue_task.c -o queue_task
 * 실행: ./queue_task
 */
#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int row, col;
    struct Node *pre;     /* 이 칸에 오기 직전의 칸 */
} Node;

typedef struct QItem {
    Node *loc;            /* 살펴볼 칸 */
    struct QItem *next;   /* 다음에 살펴볼 항목 */
} QItem;

Node *new_node(int row, int col, Node *pre)
{
    Node *n = malloc(sizeof *n);
    if (n == NULL)
        return NULL;
    n->row = row;
    n->col = col;
    n->pre = pre;
    return n;
}

void enqueue(QItem **head, QItem **tail, Node *loc)
{
    QItem *q = malloc(sizeof *q);
    if (q == NULL)
        return;
    q->loc = loc;
    q->next = NULL;
    if (*tail == NULL)
        *head = q;
    else
        (*tail)->next = q;
    *tail = q;
}

/* TODO: dequeue
 * 1. 큐가 비었으면(*head가 NULL) NULL을 돌려준다.
 * 2. 맨 앞 항목이 가리키는 칸(loc)을 따로 받아 둔다.
 * 3. *head를 다음 항목으로 옮기고, 큐가 비게 되면 *tail도 NULL로 만든다.
 * 4. 맨 앞 항목을 free하고 2의 칸을 돌려준다. 칸(Node)은 해제하지 않는다. */
Node *dequeue(QItem **head, QItem **tail)
{
    (void)head; (void)tail;
    return NULL;
}

void show(const char *title, QItem *head, QItem *tail)
{
    printf("[%s] head=%p tail=%p\n", title, (void *)head, (void *)tail);
    for (QItem *q = head; q != NULL; q = q->next)
    {
        printf("  항목 %p: 칸 (%d, %d), next=", (void *)q, q->loc->row, q->loc->col);
        if (q->next == NULL)
            printf("NULL\n");
        else
            printf("%p\n", (void *)q->next);
    }
}

int main(void)
{
    QItem *head = NULL, *tail = NULL;

    Node *start = new_node(1, 1, NULL);
    Node *down = new_node(2, 1, start);
    Node *right = new_node(1, 2, start);

    enqueue(&head, &tail, start);
    enqueue(&head, &tail, down);
    enqueue(&head, &tail, right);
    show("셋을 넣은 뒤", head, tail);

    Node *cur = dequeue(&head, &tail);
    if (cur == NULL)
    {
        printf("dequeue가 아직 아무것도 꺼내지 않습니다.\n");
        return 0;
    }
    printf("꺼낸 칸: (%d, %d)\n", cur->row, cur->col);
    show("하나를 꺼낸 뒤", head, tail);

    printf("down의 pre가 가리키는 칸: (%d, %d)\n", down->pre->row, down->pre->col);

    while (head != NULL && dequeue(&head, &tail) != NULL)
        ;
    free(start);
    free(down);
    free(right);
    return 0;
}
