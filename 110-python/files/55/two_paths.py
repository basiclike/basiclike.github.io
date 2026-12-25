class Student:
    def __init__(self, number, student_id, name, scores):
        self.number = number
        self.student_id = student_id
        self.name = name
        self.scores = scores

    def total(self):
        total = 0
        for subject in self.scores:
            total = total + self.scores[subject]
        return total

    def average(self):
        return self.total() / len(self.scores)


minsu = Student(2, '002', '민수', {'국어': 87, '영어': 80, '수학': 67, '과학': 85})


def edit_from_menu(student, subject, score):
    if 0 <= score <= 100:
        student.scores[subject] = score
    else:
        print('0부터 100까지 입력하세요.')


def apply_corrections(student, corrections):
    for subject in corrections:
        student.scores[subject] = corrections[subject]


edit_from_menu(minsu, '과학', 850)
print('메뉴 뒤', minsu.scores['과학'])
apply_corrections(minsu, {'과학': 850})
print('일괄 정정 뒤', minsu.scores['과학'])
print('평균', minsu.average())
