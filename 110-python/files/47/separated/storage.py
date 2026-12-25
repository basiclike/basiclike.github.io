import csv
import json

SUBJECTS = ['국어', '영어', '수학', '과학']
FIELDS = ['번호', '학번', '이름'] + SUBJECTS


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
