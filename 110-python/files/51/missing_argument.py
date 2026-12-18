class Student:
    def __init__(self, number, student_id, name, scores):
        self.number = number
        self.student_id = student_id
        self.name = name
        self.scores = scores


minsu = Student(2, '002', '민수', {'국어': 87, '영어': 80, '수학': 67, '과학': 86})
print('민수를 만들었습니다')

# 서연의 점수를 빠뜨렸습니다. 이 줄에서 멈춥니다.
seoyeon = Student(1, '001', '서연')
print('서연을 만들었습니다')

print(seoyeon.name, seoyeon.scores['과학'])
