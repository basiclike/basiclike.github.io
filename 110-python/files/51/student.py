class Student:
    def __init__(self, number, student_id, name, scores):
        self.number = number
        self.student_id = student_id
        self.name = name
        self.scores = scores


minsu = Student(2, '002', '민수', {'국어': 87, '영어': 80, '수학': 67, '과학': 86})
seoyeon = Student(1, '001', '서연', {'국어': 55, '영어': 65, '수학': 91, '과학': 89})

minsu.scores['과학'] = 85
print(minsu.name, minsu.scores['과학'])
print(seoyeon.name, seoyeon.scores['과학'])
