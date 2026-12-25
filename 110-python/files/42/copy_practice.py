students = [
    {"번호": 1, "이름": "서연", "과학": 89},
    {"번호": 2, "이름": "민수", "과학": 86},
]

copied = students[:]
copied[1]["과학"] = 85

print("사본", copied[1]["과학"])
print("원본", students[1]["과학"])
print(copied is students)
print(copied[1] is students[1])
