SUBJECTS = ['국어', '영어', '수학', '과학']
GOAL = 80


def calculate_total(scores):
    total = 0
    for score in scores:
        total = total + score
    return total


def calculate_average(scores):
    return calculate_total(scores) / len(scores)


def reached_goal(average):
    return average >= GOAL


scores = [87, 80, 67, 86]
average = calculate_average(scores)
print(calculate_total(scores))
print(average)
print(reached_goal(average))
