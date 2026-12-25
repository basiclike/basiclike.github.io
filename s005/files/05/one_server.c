/* 한 번에 한 사람만 받는 에코 서버
 * 빌드: gcc one_server.c -o one_server
 * 실행: ./one_server 9190
 * 시험: 다른 터미널 둘에서 nc 127.0.0.1 9190
 */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <arpa/inet.h>
#include <sys/socket.h>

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
        char buf[100];
        ssize_t len;
        int sock = accept(serv_sock, NULL, NULL);

        if (sock == -1)
            break;
        printf("[연결] 소켓 %d\n", sock);
        while ((len = recv(sock, buf, sizeof buf, 0)) > 0)   /* 이 사람이 나갈 때까지 여기서 돈다 */
            send(sock, buf, (size_t)len, 0);
        close(sock);
        printf("[끝] 소켓 %d\n", sock);
    }
    close(serv_sock);
    return 0;
}
