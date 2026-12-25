def calculate_average(scores):
    total = 0
    count = 0
    for score in scores:
        total = total + score
        count = count + 1
    average = total / count
    total = total + scores[-1]
    return average

scores = [80, 90, 100]
result = calculate_average(scores)
print("평균:", result)
