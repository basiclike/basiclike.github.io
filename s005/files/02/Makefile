CC = gcc
CFLAGS = -Wall -g

all: hello_server hello_client tcp_client

hello_server: hello_server.c
	$(CC) $(CFLAGS) -o hello_server hello_server.c

hello_client: hello_client.c
	$(CC) $(CFLAGS) -o hello_client hello_client.c

tcp_client: tcp_client.c
	$(CC) $(CFLAGS) -o tcp_client tcp_client.c

clean:
	rm -f hello_server hello_client tcp_client
