class Student:
    def __init__(self, number, student_id, name, scores):
        self.number = number
        self.student_id = student_id
        self.name = name
        self.scores = scores

    def has_missing(self):
        return None in self.scores.values()

    def total(self):
        total = 0
        for subject in self.scores:
            total = total + self.scores[subject]
        return total

    def average(self):
        return self.total() / len(self.scores)


class Classroom:
    def __init__(self, students):
        self.students = students

    def find(self, number):
        for student in self.students:
            if student.number == number:
                return student
        return None

    def subject_average(self, subject):
        if len(self.students) == 0:
            return None
        total = 0
        for student in self.students:
            if student.scores[subject] is None:
                return None
            total = total + student.scores[subject]
        return total / len(self.students)

    def goal_students(self, goal):
        names = []
        for student in self.students:
            if not student.has_missing() and student.average() >= goal:
                names.append(student.name)
        return names


classroom = Classroom([
    Student(1, '001', '서연', {'국어': 55, '영어': 65, '수학': 91, '과학': 89}),
    Student(2, '002', '민수', {'국어': 87, '영어': 80, '수학': 67, '과학': 86}),
    Student(3, '003', '도윤', {'국어': 43, '영어': 77, '수학': 77, '과학': 83}),
    Student(4, '004', '하준', {'국어': 98, '영어': 91, '수학': 89, '과학': 82}),
])

print('개인 평균', classroom.find(2).average())
print('과학 평균', classroom.subject_average('과학'))
