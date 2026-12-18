class Student:
    pass


minsu = Student()
minsu.student_id = '002'
minsu.name = '민수'
minsu.science = 86

seoyeon = Student()
seoyeon.student_id = '001'
seoyeon.name = '서연'
seoyeon.science = 89

minsu.science = 85
print(minsu.name, minsu.science)
print(seoyeon.name, seoyeon.science)
