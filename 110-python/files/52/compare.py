from student import Student


def calculate_average(scores):
    total = 0
    for score in scores:
        total = total + score
    return total / len(scores)


minsu = Student(2, '002', '민수', {'국어': 87, '영어': 80, '수학': 67, '과학': 86})
seoyeon = Student(1, '001', '서연', {'국어': 55, '영어': 65, '수학': 91, '과학': 89})

print(calculate_average([87, 80, 67, 86]), minsu.average())

minsu.scores['과학'] = 85
print(calculate_average([87, 80, 67, 85]), minsu.average())
print(seoyeon.average())
