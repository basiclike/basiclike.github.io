students = [
    {"학번": "001", "이름": "서연", "점수": [55, 65, 91, 89]},
    {"학번": "002", "이름": "민수", "점수": [87, 80, 67, 86]},
    {"학번": "003", "이름": "도윤", "점수": [43, 77, 77, 83]},
    {"학번": "004", "이름": "하준", "점수": [98, 91, 89, 82]},
]

# 개인 조회: 2번 학생
student = students[1]
total = 0
for score in student["점수"]:
    total = total + score
average = total / len(student["점수"])
print("[개인 조회]", student["이름"], f"{average:.2f}", "달성" if average >= 80 else "미달")

# 목표 달성 명단
print("[목표 달성 명단]")
for student in students:
    total = 0
    for score in student["점수"]:
        total = total + score
    average = total / len(student["점수"])
    if average >= 80:
        print(student["이름"], f"{average:.2f}")
