/* Hello World 서버의 Windows(Winsock) 판
 * 빌드(MinGW): gcc win_hello_server.c -o win_hello_server.exe -lws2_32
 * 실행: win_hello_server.exe 9190
 */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <winsock2.h>

static void fail(const char *message)
{
    fprintf(stderr, "%s 오류: %d\n", message, WSAGetLastError());
    exit(1);
}

int main(int argc, char *argv[])
{
    if (argc != 2)
    {
        printf("사용법: %s <포트>\n", argv[0]);
        return 1;
    }

    /* [0] Winsock 시작: 버전 2.2를 요청한다 */
    WSADATA wsa;
    if (WSAStartup(MAKEWORD(2, 2), &wsa) != 0)
    {
        fprintf(stderr, "WSAStartup 실패\n");
        return 1;
    }

    /* [1] 생성 */
    SOCKET serv_sock = socket(PF_INET, SOCK_STREAM, 0);
    if (serv_sock == INVALID_SOCKET)
        fail("socket");

    /* [2] 결합 */
    struct sockaddr_in serv_addr;
    memset(&serv_addr, 0, sizeof serv_addr);
    serv_addr.sin_family = AF_INET;
    serv_addr.sin_addr.s_addr = htonl(INADDR_ANY);
    serv_addr.sin_port = htons((unsigned short)atoi(argv[1]));
    if (bind(serv_sock, (struct sockaddr *)&serv_addr, sizeof serv_addr) == SOCKET_ERROR)
        fail("bind");

    /* [3] 대기 */
    if (listen(serv_sock, 5) == SOCKET_ERROR)
        fail("listen");
    printf("%s번 포트에서 연결을 기다립니다.\n", argv[1]);
    fflush(stdout);   /* 기다리는 동안에도 이 줄이 바로 보이게 한다 */

    /* [4] 수락 */
    struct sockaddr_in clnt_addr;
    int clnt_size = sizeof clnt_addr;
    SOCKET clnt_sock = accept(serv_sock, (struct sockaddr *)&clnt_addr, &clnt_size);
    if (clnt_sock == INVALID_SOCKET)
        fail("accept");

    /* [5] 송수신: write 대신 send */
    char message[] = "Hello World!";
    send(clnt_sock, message, (int)sizeof message, 0);

    /* [6] 닫음: close 대신 closesocket, 마지막에 WSACleanup */
    closesocket(clnt_sock);
    closesocket(serv_sock);
    WSACleanup();
    return 0;
}
