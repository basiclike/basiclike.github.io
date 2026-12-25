classes = {
    "1반": [
        {"학번": "001", "이름": "서연", "국어": 55, "영어": 65, "수학": 91},
        {"학번": "002", "이름": "민수", "국어": 87, "영어": 80, "수학": 67},
    ],
    "2반": [
        {"학번": "101", "이름": "도윤", "국어": 43, "영어": 77, "수학": 77},
        {"학번": "102", "이름": "하준", "국어": 98, "영어": 91, "수학": 89},
    ],
}

for class_name, students in classes.items():
    print(f"[{class_name}]")
    for student in students:
        total = student["국어"] + student["영어"] + student["수학"]
        average = total / 3
        print(student["학번"], student["이름"], "평균", f"{average:.2f}")
