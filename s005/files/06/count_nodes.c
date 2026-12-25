/* 출구를 찾은 순간의 칸 노드를 세어 보는 파일
 * 빌드: gcc count_nodes.c -o count_nodes
 * 실행: ./count_nodes
 */
#include <stdio.h>
#include <stdlib.h>

#define MAX_ROWS 20
#define MAX_COLS 40

typedef struct Node {
    int row, col;
    struct Node *pre;
    struct Node *made;   /* 만든 순서대로 이은 목록 */
} Node;

typedef struct QItem {
    Node *loc;
    struct QItem *next;
} QItem;

static Node *made_list = NULL;   /* 데이터 영역: 프로그램 내내 남는다 */
static int node_count = 0;

Node *new_node(int row, int col, Node *pre)
{
    Node *n = malloc(sizeof *n);
    if (n == NULL)
        return NULL;
    n->row = row;
    n->col = col;
    n->pre = pre;
    n->made = made_list;
    made_list = n;
    node_count++;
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

Node *dequeue(QItem **head, QItem **tail)
{
    QItem *first = *head;
    Node *loc = first->loc;
    *head = first->next;
    if (*head == NULL)
        *tail = NULL;
    free(first);
    return loc;
}

int main(void)
{
    char map[MAX_ROWS][MAX_COLS] = {
        "###########",
        "#S..#.....#",
        "#.#.#.###.#",
        "#.#...#...#",
        "#.#####.#.#",
        "#...#...#.#",
        "###.#.###.#",
        "#.....#..G#",
        "###########",
    };
    const int dr[4] = {0, 1, 0, -1};
    const int dc[4] = {1, 0, -1, 0};
    QItem *head = NULL, *tail = NULL;
    Node *goal = NULL;
    int taken = 0;

    enqueue(&head, &tail, new_node(1, 1, NULL));
    while (head != NULL && goal == NULL)
    {
        Node *cur = dequeue(&head, &tail);
        taken++;
        for (int d = 0; d < 4; d++)
        {
            int r = cur->row + dr[d], c = cur->col + dc[d];
            if (map[r][c] == 'G')
            {
                goal = new_node(r, c, cur);
                break;
            }
            if (map[r][c] != '.')
                continue;
            map[r][c] = 'o';
            enqueue(&head, &tail, new_node(r, c, cur));
        }
    }

    /* 멈춘 순간: G를 찾은 직후 */
    int waiting = 0;
    for (QItem *q = head; q != NULL; q = q->next)
        waiting++;
    int on_path = 0;
    for (Node *p = goal; p != NULL; p = p->pre)
        on_path++;

    printf("만든 칸 노드: %d개\n", node_count);
    printf("큐에서 꺼낸 칸: %d개\n", taken);
    printf("큐에 남은 항목: %d개\n", waiting);
    printf("G에서 pre로 닿는 칸: %d개\n", on_path);
    printf("pre로 닿지 않는 칸: %d개\n", node_count - on_path);

    while (head != NULL)
        dequeue(&head, &tail);
    while (made_list != NULL)
    {
        Node *next = made_list->made;
        free(made_list);
        made_list = next;
        node_count--;
    }
    printf("해제 후 남은 칸 노드: %d개\n", node_count);
    return 0;
}
