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
