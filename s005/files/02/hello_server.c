/* Hello World 서버: 연결한 클라이언트에 인사말 하나를 보내고 끝난다
 * 빌드: make
 * 실행: ./hello_server 9190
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
    if (argc != 2)
    {
        printf("사용법: %s <포트>\n", argv[0]);
        return 1;
    }

    /* [1] 생성: 서버 소켓 */
    int serv_sock = socket(PF_INET, SOCK_STREAM, 0);
    if (serv_sock == -1)
        fail("socket");
    printf("서버 소켓 번호: %d\n", serv_sock);

    /* [2] 결합: 이 컴퓨터의 모든 IP와 받은 포트를 소켓에 붙인다 */
    struct sockaddr_in serv_addr;
    memset(&serv_addr, 0, sizeof serv_addr);
    serv_addr.sin_family = AF_INET;
    serv_addr.sin_addr.s_addr = htonl(INADDR_ANY);
    serv_addr.sin_port = htons((unsigned short)atoi(argv[1]));
    if (bind(serv_sock, (struct sockaddr *)&serv_addr, sizeof serv_addr) == -1)
        fail("bind");

    /* [3] 대기: 연결 요청을 기다리는 줄을 5개까지 만든다 */
    if (listen(serv_sock, 5) == -1)
        fail("listen");
    printf("%s번 포트에서 연결을 기다립니다.\n", argv[1]);

    /* [4] 수락: 연결 요청 하나를 받아 연결 소켓을 만든다 */
    struct sockaddr_in clnt_addr;
    socklen_t clnt_size = sizeof clnt_addr;
    int clnt_sock = accept(serv_sock, (struct sockaddr *)&clnt_addr, &clnt_size);
    if (clnt_sock == -1)
        fail("accept");
    printf("연결 소켓 번호: %d (상대 %s)\n", clnt_sock, inet_ntoa(clnt_addr.sin_addr));

    /* [5] 송수신 */
    char message[] = "Hello World!";
    write(clnt_sock, message, sizeof message);

    /* [6] 닫음 */
    close(clnt_sock);
    close(serv_sock);
    return 0;
}
