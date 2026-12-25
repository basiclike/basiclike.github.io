/* Hello World 클라이언트의 Windows(Winsock) 판
 * 빌드(MinGW): gcc win_hello_client.c -o win_hello_client.exe -lws2_32
 * 실행: win_hello_client.exe 127.0.0.1 9190
 */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <winsock2.h>
#include <ws2tcpip.h>   /* inet_pton */

static void fail(const char *message)
{
    fprintf(stderr, "%s 오류: %d\n", message, WSAGetLastError());
    exit(1);
}

int main(int argc, char *argv[])
{
    if (argc != 3)
    {
        printf("사용법: %s <IP> <포트>\n", argv[0]);
        return 1;
    }

    WSADATA wsa;
    if (WSAStartup(MAKEWORD(2, 2), &wsa) != 0)
    {
        fprintf(stderr, "WSAStartup 실패\n");
        return 1;
    }

    SOCKET sock = socket(PF_INET, SOCK_STREAM, 0);
    if (sock == INVALID_SOCKET)
        fail("socket");

    struct sockaddr_in serv_addr;
    memset(&serv_addr, 0, sizeof serv_addr);
    serv_addr.sin_family = AF_INET;
    serv_addr.sin_port = htons((unsigned short)atoi(argv[2]));
    if (inet_pton(AF_INET, argv[1], &serv_addr.sin_addr) != 1)
    {
        fprintf(stderr, "IP 주소를 바꾸지 못했습니다: %s\n", argv[1]);
        return 1;
    }
    if (connect(sock, (struct sockaddr *)&serv_addr, sizeof serv_addr) == SOCKET_ERROR)
        fail("connect");

    /* read 대신 recv */
    char message[30];
    int len = recv(sock, message, (int)sizeof message - 1, 0);
    if (len == SOCKET_ERROR)
        fail("recv");
    message[len] = '\0';
    printf("서버가 보낸 글: %s\n", message);

    closesocket(sock);
    WSACleanup();
    return 0;
}
