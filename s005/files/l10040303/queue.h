#ifndef QUEUE_H
#define QUEUE_H

typedef struct Node {
    int row;
    int col;
    struct Node *pre;    /* 이 칸에 오기 직전의 칸 */
} Node;

typedef struct QItem {
    Node *loc;           /* 살펴볼 칸 */
    struct QItem *next;  /* 다음에 살펴볼 항목 */
} QItem;

/* 칸을 힙에 만들어 주소를 돌려준다. 빌리지 못하면 NULL */
Node *new_node(int row, int col, Node *pre);

/* 맨 뒤에 칸을 하나 넣는다. 넣으면 1, 빌리지 못하면 0 */
int enqueue(QItem **head, QItem **tail, Node *loc);

/* 맨 앞의 항목을 없애고 그 칸을 돌려준다. 비었으면 NULL */
Node *dequeue(QItem **head, QItem **tail);

/* 남은 항목을 모두 없앤다 */
void clear_queue(QItem **head, QItem **tail);

/* goal에서 pre를 따라가며 칸을 돌려준다. 돌려준 칸의 수를 돌려준다 */
int free_path(Node *goal);

#endif
