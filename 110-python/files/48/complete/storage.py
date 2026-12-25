import csv
import json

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
