def grade_of(average):
    if average >= 70:
        return "근접"
    elif average >= 80:
        return "달성"
    else:
        return "미달성"


students = [
    {"이름": "서연", "점수": [55, 65, 91]},
    {"이름": "하준", "점수": [98, 91, 89]},
    {"이름": "민수", "점수": [87, 80, 67]},
]

for student in students:
    total = sum(student["점수"])
    average = total / 3
    result = grade_of(average)
    print(student["이름"], total, f"{average:.2f}", result)
