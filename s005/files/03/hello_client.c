/* Hello World 클라이언트: 서버에 연결해 받은 글을 찍는다
 * 빌드: make
 * 실행: ./hello_client 127.0.0.1 9190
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

    /* [1] 생성: 클라이언트 소켓 */
    int sock = socket(PF_INET, SOCK_STREAM, 0);
    if (sock == -1)
        fail("socket");
    printf("클라이언트 소켓 번호: %d\n", sock);

    /* [2] 연결: 서버의 IP와 포트로 연결을 요청한다 */
    struct sockaddr_in serv_addr;
    memset(&serv_addr, 0, sizeof serv_addr);
    serv_addr.sin_family = AF_INET;
    serv_addr.sin_addr.s_addr = inet_addr(argv[1]);
    serv_addr.sin_port = htons((unsigned short)atoi(argv[2]));
    if (connect(sock, (struct sockaddr *)&serv_addr, sizeof serv_addr) == -1)
        fail("connect");

    /* [3] 송수신 */
    char message[30];
    ssize_t len = read(sock, message, sizeof message - 1);
    if (len == -1)
        fail("read");
    message[len] = '\0';
    printf("서버가 보낸 글: %s\n", message);

    /* [4] 닫음 */
    close(sock);
    return 0;
}
