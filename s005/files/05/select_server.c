/* 여러 클라이언트를 select로 기다리는 에코 서버
 * 빌드: gcc select_server.c -o select_server
 * 실행: ./select_server 9190
 * 시험: 다른 터미널 둘에서 nc 127.0.0.1 9190
 */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <arpa/inet.h>
#include <sys/socket.h>
#include <sys/select.h>

#define MAX_CLIENTS 10

int clients[MAX_CLIENTS];   /* 연결 소켓 번호를 담는 배열 */
int num_clients = 0;

void add_client(int sock)
{
    if (num_clients >= MAX_CLIENTS)
    {
        printf("[거절] 자리가 없어 소켓 %d을 닫습니다.\n", sock);
        close(sock);
        return;
    }
    clients[num_clients++] = sock;
    printf("[추가] 소켓 %d, 지금 %d명\n", sock, num_clients);
}

void remove_client(int index)
{
    int sock = clients[index];
    clients[index] = clients[num_clients - 1];   /* 마지막 칸으로 덮어쓴다 */
    num_clients--;
    close(sock);
    printf("[삭제] 소켓 %d, 지금 %d명\n", sock, num_clients);
}

int max_socket(int serv_sock)
{
    int max = serv_sock;
    for (int i = 0; i < num_clients; i++)
        if (clients[i] > max)
            max = clients[i];
    return max;
}

int main(int argc, char *argv[])
{
    if (argc != 2)
    {
        printf("사용법: %s <포트>\n", argv[0]);
        return 1;
    }
    setvbuf(stdout, NULL, _IONBF, 0);   /* 기록을 버퍼에 모으지 않고 바로 찍는다 */
    int serv_sock = socket(PF_INET, SOCK_STREAM, 0);
    struct sockaddr_in addr;
    memset(&addr, 0, sizeof addr);
    addr.sin_family = AF_INET;
    addr.sin_addr.s_addr = htonl(INADDR_ANY);
    addr.sin_port = htons((unsigned short)atoi(argv[1]));
    if (bind(serv_sock, (struct sockaddr *)&addr, sizeof addr) == -1 || listen(serv_sock, 5) == -1)
    {
        perror("bind/listen");
        return 1;
    }
    printf("서버 소켓 %d, %s번 포트에서 기다립니다.\n", serv_sock, argv[1]);

    for (;;)
    {
        /* select가 집합을 바꾸므로 매번 새로 채운다 */
        fd_set reads;
        FD_ZERO(&reads);
        FD_SET(serv_sock, &reads);
        for (int i = 0; i < num_clients; i++)
            FD_SET(clients[i], &reads);

        if (select(max_socket(serv_sock) + 1, &reads, NULL, NULL, NULL) == -1)
        {
            perror("select");
            break;
        }

        if (FD_ISSET(serv_sock, &reads))          /* 새 연결 요청 */
        {
            int sock = accept(serv_sock, NULL, NULL);
            if (sock != -1)
                add_client(sock);
        }

        for (int i = num_clients - 1; i >= 0; i--)   /* 뒤에서부터 살펴야 지워도 건너뛰지 않는다 */
        {
            if (!FD_ISSET(clients[i], &reads))
                continue;
            char buf[100];
            ssize_t len = recv(clients[i], buf, sizeof buf, 0);
            if (len <= 0)                          /* 0: 상대가 연결을 닫았다 */
                remove_client(i);
            else
                send(clients[i], buf, (size_t)len, 0);   /* 받은 바이트를 그대로 돌려준다 */
        }
    }
    close(serv_sock);
    return 0;
}
