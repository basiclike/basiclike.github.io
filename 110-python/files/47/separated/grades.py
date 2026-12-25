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
