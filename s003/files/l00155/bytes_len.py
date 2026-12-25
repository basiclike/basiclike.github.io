for text in ("hello", "안녕하세요"):
    print(text, "글자 수:", len(text), "바이트 수:", len(text.encode("utf-8")))
