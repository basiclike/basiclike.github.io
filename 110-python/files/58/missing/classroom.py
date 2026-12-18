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
            score = student.score_of(subject)
            if score is None:
                return None
            total = total + score
        return total / len(self.students)

    def goal_students(self, goal):
        names = []
        for student in self.students:
            if not student.has_missing() and student.average() >= goal:
                names.append(student.name)
        return names
