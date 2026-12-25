# 컴파일러와 실행 파일의 이름
CC = gcc
TARGET = myprogram

# 소스와 목적 파일
SRCS = main.c foo.c bar.c
OBJS = $(SRCS:.c=.o)

all: $(TARGET)

$(TARGET): $(OBJS)
	$(CC) $(OBJS) -o $@

%.o: %.c
	$(CC) -c $< -o $@

clean:
	rm -f $(TARGET) *.o
