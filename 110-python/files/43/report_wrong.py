students = [
    {'번호': 1, '학번': '001', '이름': '서연', '국어': 55, '영어': 65, '수학': 91, '과학': None},
    {'번호': 2, '학번': '002', '이름': '민수', '국어': 87, '영어': 80, '수학': 67, '과학': 86},
    {'번호': 3, '학번': '003', '이름': '도윤', '국어': 43, '영어': 77, '수학': 77, '과학': 83},
    {'번호': 4, '학번': '004', '이름': '하준', '국어': 98, '영어': 91, '수학': 89, '과학': 82},
]


print('학급 성적 보고서')
for subject in ['국어', '영어', '수학', '과학']:
    total = 0
    for student in students:
        total = total + (student[subject] or 0)
    print(f'{subject} 평균 {total / len(students):.2f}점')
for student in students:
    total = 0
    for subject in ['국어', '영어', '수학', '과학']:
        total = total + (student[subject] or 0)
    if total / 4 >= 80:
        print(f"목표 달성 {student['이름']}")
