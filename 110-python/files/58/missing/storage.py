import csv
import json

from student import Student

SUBJECTS = ['국어', '영어', '수학', '과학']
FIELDS = ['번호', '학번', '이름'] + SUBJECTS


def to_score(text):
    if text == '':
        return None
    score = int(text)
    if score < 0 or score > 100:
        raise ValueError('점수는 0부터 100까지 입력합니다.')
    return score


def load_csv(path):
    students = []
    errors = []
    with open(path, 'r', encoding='utf-8-sig', newline='') as file:
        for row in csv.DictReader(file):
            student = {'번호': int(row['번호']), '학번': row['학번'], '이름': row['이름']}
            valid = True
            for subject in SUBJECTS:
                try:
                    student[subject] = to_score(row[subject])
                except ValueError:
                    errors.append(f"{row['번호']}번 {subject} 값 확인: {row[subject]}")
                    valid = False
            if valid:
                students.append(student)
    return students, errors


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


def to_objects(rows):
    students = []
    for row in rows:
        scores = {}
        for subject in SUBJECTS:
            scores[subject] = row[subject]
        students.append(Student(row['번호'], row['학번'], row['이름'], scores))
    return students


def to_rows(students):
    rows = []
    for student in students:
        row = {'번호': student.number, '학번': student.student_id, '이름': student.name}
        for subject in SUBJECTS:
            row[subject] = student.score_of(subject)
        rows.append(row)
    return rows
