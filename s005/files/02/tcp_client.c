/* 보낸 글을 1바이트씩 여러 번 읽는 클라이언트
 * 빌드: make
 * 실행: ./tcp_client 127.0.0.1 9190
 */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <arpa/inet.h>
#include <sys/socket.h>

static void fail(const char *message)
{
    perror(message);
    exit(1);
}

int main(int argc, char *argv[])
{
    if (argc != 3)
    {
        printf("사용법: %s <IP> <포트>\n", argv[0]);
        return 1;
    }

    int sock = socket(PF_INET, SOCK_STREAM, 0);
    if (sock == -1)
        fail("socket");

    struct sockaddr_in serv_addr;
    memset(&serv_addr, 0, sizeof serv_addr);
    serv_addr.sin_family = AF_INET;
    serv_addr.sin_addr.s_addr = inet_addr(argv[1]);
    serv_addr.sin_port = htons((unsigned short)atoi(argv[2]));
    if (connect(sock, (struct sockaddr *)&serv_addr, sizeof serv_addr) == -1)
        fail("connect");

    /* 한 바이트씩 읽는다. 0이 돌아오면 서버가 연결을 끝낸 것이다. */
    char message[30];
    size_t total = 0;
    int count = 0;
    ssize_t len = 0;

    while (total < sizeof message - 1)
    {
        len = read(sock, &message[total], 1);
        if (len <= 0)
            break;
        total += (size_t)len;
        count++;
    }
    if (len == -1)
        fail("read");
    message[total] = '\0';
    printf("서버가 보낸 글: %s\n", message);
    printf("read가 글자를 가져온 횟수: %d\n", count);

    close(sock);
    return 0;
}
