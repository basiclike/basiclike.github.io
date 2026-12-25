students = [
    {"이름": "서연", "점수": [55, 65, 91]},
    {"이름": "하준", "점수": [98, 91, 89]},
    {"이름": "민수", "점수": [80, 80, 80]},
    {"이름": "도윤", "점수": [70, 70, 70]},
]
TARGET = 80

for student in students:
    average = sum(student["점수"]) / 3
    if average >= TARGET:
        print(student["이름"], f"{average:.2f}", "달성")
    elif average >= TARGET - 10:
        print(student["이름"], f"{average:.2f}", "근접")
    else:
        print(student["이름"], f"{average:.2f}", "미달성")

print("확인 끝")
