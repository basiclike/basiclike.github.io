GOAL = 80


def calculate_average(scores):
    total = 0
    for score in scores:
        total = total + score
    return total / len(scores)


def reached_goal(average):
    return average >= GOAL


students = [
    {'번호': 1, '학번': '001', '이름': '서연', '국어': 55, '영어': 65, '수학': 91, '과학': 89},
    {'번호': 2, '학번': '002', '이름': '민수', '국어': 87, '영어': 80, '수학': 67, '과학': 86},
    {'번호': 3, '학번': '003', '이름': '도윤', '국어': 43, '영어': 77, '수학': 77, '과학': 83},
    {'번호': 4, '학번': '004', '이름': '하준', '국어': 98, '영어': 91, '수학': 89, '과학': 82},
]

while True:
    print('1 개인 조회  2 과목 평균  3 목표 달성 명단  0 종료')
    menu = input('메뉴 번호 ')

    if menu == '0':
        print('프로그램을 마칩니다.')
        break
    elif menu == '1':
        number = int(input('학생 번호 '))
        found = False
        for student in students:
            if student['번호'] == number:
                scores = [student['국어'], student['영어'], student['수학'], student['과학']]
                if None in scores:
                    print('입력하지 않은 점수가 있어 판정을 보류합니다.')
                    found = True
                    break
                average = calculate_average(scores)
                print(f"학번 {student['학번']}  이름 {student['이름']}")
                print(f'총점 {sum(scores)}점  평균 {average:.2f}점')
                if reached_goal(average):
                    print('목표 달성')
                else:
                    print('목표 미달')
                found = True
                break
        if not found:
            print('없는 번호입니다. 메뉴로 돌아갑니다.')
    elif menu == '2':
        for subject in ['국어', '영어', '수학', '과학']:
            subject_total = 0
            missing = False
            for student in students:
                if student[subject] is None:
                    missing = True
                else:
                    subject_total = subject_total + student[subject]
            if missing:
                print(f'{subject} 평균 보류')
            else:
                print(f'{subject} 평균 {subject_total / len(students):.2f}점')
    elif menu == '3':
        count = 0
        for student in students:
            scores = [student['국어'], student['영어'], student['수학'], student['과학']]
            if None in scores:
                print(f"{student['학번']} {student['이름']} 판정 보류")
                continue
            average = calculate_average(scores)
            if reached_goal(average):
                print(f"{student['학번']} {student['이름']} 평균 {average:.2f}점")
                count = count + 1
        print(f'목표 달성 {count}명')
    else:
        print('메뉴에 있는 번호를 입력하세요.')
