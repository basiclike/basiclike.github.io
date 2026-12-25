def show_average(scores):
    print("평균", sum(scores) / len(scores))


students = {"민수": [87, 80, 67, 86], "도윤": [43, 77, 77, 83]}

for name, scores in students.items():
    average = show_average(scores)
    if average >= 80:
        print(name, "달성")
    else:
        print(name, "미달")
