import csv
import json

SUBJECTS = ['국어', '영어', '수학', '과학']
FIELDS = ['번호', '학번', '이름'] + SUBJECTS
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


def student_scores(student):
    scores = []
    for subject in SUBJECTS:
        scores.append(student[subject])
    return scores


def subject_average(students, subject):
    scores = []
    for student in students:
        scores.append(student[subject])
    if None in scores:
        return None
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
        scores = student_scores(student)
        if None in scores:
            continue
        if reached_goal(calculate_average(scores)):
            names.append(student['이름'])
    return names


def to_score(text):
    if text == '':
        return None
    return int(text)


def load_csv(path):
    students = []
    with open(path, 'r', encoding='utf-8-sig', newline='') as file:
        for row in csv.DictReader(file):
            student = {'번호': int(row['번호']), '학번': row['학번'], '이름': row['이름']}
            for subject in SUBJECTS:
                student[subject] = to_score(row[subject])
            students.append(student)
    return students


def save_csv(path, students):
    with open(path, 'w', encoding='utf-8-sig', newline='') as file:
        writer = csv.DictWriter(file, fieldnames=FIELDS)
        writer.writeheader()
        writer.writerows(students)


def load_json(path):
    with open(path, 'r', encoding='utf-8') as file:
        return json.load(file)


def save_json(path, students):
    with open(path, 'w', encoding='utf-8') as file:
        json.dump(students, file, ensure_ascii=False, indent=2)


def show_student(students, number):
    for student in students:
        if student['번호'] == number:
            print(f"학번 {student['학번']}  이름 {student['이름']}")
            scores = student_scores(student)
            if None in scores:
                print('입력하지 않은 점수가 있어 판정을 보류합니다.')
                return
            average = calculate_average(scores)
            print(f'총점 {calculate_total(scores)}점  평균 {average:.2f}점')
            print('목표 달성' if reached_goal(average) else '목표 미달')
            return
    print('없는 번호입니다. 메뉴로 돌아갑니다.')


def show_subjects(students):
    for subject in SUBJECTS:
        average = subject_average(students, subject)
        if average is None:
            print(f'{subject} 평균 보류')
        else:
            print(f'{subject} 평균 {average:.2f}점')


def main():
    students = load_csv('students.csv')
    while True:
        print('1 개인 조회  2 과목 평균  3 목표 달성 명단  4 JSON으로 저장  0 종료')
        menu = input('메뉴 번호 ')
        if menu == '0':
            print('프로그램을 마칩니다.')
            break
        elif menu == '1':
            show_student(students, int(input('학생 번호 ')))
        elif menu == '2':
            show_subjects(students)
        elif menu == '3':
            print('목표 달성', goal_students(students))
        elif menu == '4':
            save_json('students.json', students)
            print('students.json에 저장했습니다.')
        else:
            print('메뉴에 있는 번호를 입력하세요.')


main()
