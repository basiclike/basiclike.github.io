with open('science.txt', 'r', encoding='utf-8') as file:
    text = file.read()

science_score = int(text)
average = (87 + 80 + 67 + science_score) / 4
print('읽은 점수', science_score)
print('평균', average)
