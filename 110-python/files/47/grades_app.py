def calculate(scores):
    total = sum(scores)
    average = total / len(scores)
    if average >= 80:
        grade = "달성"
    elif average >= 70:
        grade = "근접"
    else:
        grade = "미달"
    return total, average, grade


def format_line(name, result):
    total, average, grade = result
    return f"{name} {total} {average:.2f} {grade}"


print("[학급 보고서]")
students = {"민수": [80, 80, 80], "서연": [80, 80, 79], "하준": [70, 70, 69]}
for name, scores in students.items():
    print(format_line(name, calculate(scores)))
