TARGET = 80


def is_passed(average):
    return average >= TARGET


# 국어·영어·수학은 고정하고 과학 점수만 1점씩 바꾼 세 입력
cases = [
    [87, 80, 67, 85],
    [87, 80, 67, 86],
    [87, 80, 67, 87],
]

for scores in cases:
    average = sum(scores) / len(scores)
    print("과학", scores[-1], "평균", f"{average:.2f}", "달성" if is_passed(average) else "미달")
