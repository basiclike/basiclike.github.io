from score import Score


class Student:
    def __init__(self, number, student_id, name, scores):
        self.number = number
        self.student_id = student_id
        self.name = name
        self.scores = {}
        for subject in scores:
            if scores[subject] is None:
                self.scores[subject] = None
            else:
                self.scores[subject] = Score(scores[subject])

    def score_of(self, subject):
        if self.scores[subject] is None:
            return None
        return self.scores[subject].score

    def change_score(self, subject, value):
        if self.scores[subject] is None:
            self.scores[subject] = Score(value)
        else:
            self.scores[subject].score = value

    def has_missing(self):
        return None in self.scores.values()

    def total(self):
        total = 0
        for subject in self.scores:
            total = total + self.score_of(subject)
        return total

    def average(self):
        return self.total() / len(self.scores)
