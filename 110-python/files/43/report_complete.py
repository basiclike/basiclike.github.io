students = [
    {'번호': 1, '학번': '001', '이름': '서연', '국어': 55, '영어': 65, '수학': 91, '과학': 89},
    {'번호': 2, '학번': '002', '이름': '민수', '국어': 87, '영어': 80, '수학': 67, '과학': 86},
    {'번호': 3, '학번': '003', '이름': '도윤', '국어': 43, '영어': 77, '수학': 77, '과학': 83},
    {'번호': 4, '학번': '004', '이름': '하준', '국어': 98, '영어': 91, '수학': 89, '과학': 82},
]

SUBJECTS = ['국어', '영어', '수학', '과학']
GOAL = 80


def calculate_total(scores):
    total = 0
    for score in scores:
        total = total + score
    return total


def calculate_average(scores):
    return calculate_total(scores) / len(scores)


def reached_goal(average):
    return average >= GOAL


def subject_average(students, subject):
    scores = []
    for student in students:
        scores.append(student[subject])
    return calculate_average(scores)


def subject_best(students, subject):
    best = students[0][subject]
    for student in students:
        if student[subject] > best:
            best = student[subject]
    return best


def goal_students(students):
    names = []
    for student in students:
        scores = []
        for subject in SUBJECTS:
            scores.append(student[subject])
        if reached_goal(calculate_average(scores)):
            names.append(student['이름'])
    return names


def print_report(students):
    print('학급 성적 보고서')
    for subject in SUBJECTS:
        average = subject_average(students, subject)
        best = subject_best(students, subject)
        print(f'{subject} 평균 {average:.2f}점  최고 {best}점')
    print('목표 달성', goal_students(students))


print_report(students)
