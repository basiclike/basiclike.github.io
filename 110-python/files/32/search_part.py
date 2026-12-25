students = [
    {"번호": 1, "이름": "서연"},
    {"번호": 2, "이름": "민수"},
    {"번호": 3, "이름": "도윤"},
    {"번호": 4, "이름": "하준"},
]
number = 2

found = False
for student in students:
    print(f"  {student['번호']}번 학생과 비교합니다.")
    if student["번호"] == number:
        print("찾음:", student["이름"])
        found = True
        break
if not found:
    print("없는 번호입니다.")
