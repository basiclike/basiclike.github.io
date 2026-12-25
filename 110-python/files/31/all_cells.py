# 24강 노트북의 코드 셀 여섯 개를 위에서부터 그대로 이어 붙인 파일입니다.
# 3~5번 셀은 24강에서 고친 뒤의 모습입니다.

# 셀 1: 1. 명단과 메뉴의 역할
students = [
    {'번호': 1, '학번': '001', '이름': '서연', '국어': 55, '영어': 65, '수학': 91},
    {'번호': 2, '학번': '002', '이름': '민수', '국어': 87, '영어': 80, '수학': 67},
    {'번호': 3, '학번': '003', '이름': '도윤', '국어': 43, '영어': 77, '수학': 77},
    {'번호': 4, '학번': '004', '이름': '하준', '국어': 98, '영어': 91, '수학': 89},
]

# 셀 2: 2. 처음에 준비할 네 가지 선택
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
                total = student['국어'] + student['영어'] + student['수학']
                average = total / 3
                print(f"학번 {student['학번']}  이름 {student['이름']}")
                print(f'총점 {total}점  평균 {average:.2f}점')
                found = True
                break
        if not found:
            print('없는 번호입니다. 메뉴로 돌아갑니다.')
    elif menu == '2':
        korean_total = 0
        english_total = 0
        math_total = 0
        for student in students:
            korean_total = korean_total + student['국어']
            english_total = english_total + student['영어']
            math_total = math_total + student['수학']
        print(f'국어 평균 {korean_total / len(students):.2f}점')
        print(f'영어 평균 {english_total / len(students):.2f}점')
        print(f'수학 평균 {math_total / len(students):.2f}점')
    elif menu == '3':
        count = 0
        for student in students:
            total = student['국어'] + student['영어'] + student['수학']
            average = total / 3
            if average >= 80:
                print(f"{student['학번']} {student['이름']} 평균 {average:.2f}점")
                count = count + 1
        print(f'목표 달성 {count}명')
    else:
        print('메뉴에 있는 번호를 입력하세요.')

# 셀 3: 3. 조회 실패와 메뉴 복귀
number = 2
found = False
for student in students:
    if student['번호'] == number:
        total = student['국어'] + student['영어'] + student['수학']
        average = total / 3
        print(f"학번 {student['학번']}  이름 {student['이름']}")
        print(f'총점 {total}점  평균 {average:.2f}점')
        found = True
        break
if not found:
    print('없는 번호입니다. 메뉴로 돌아갑니다.')

# 셀 4: 4. 과목별 평균 다시 계산하기
for menu in ['2', '2']:
    korean_total = 0
    english_total = 0
    math_total = 0
    for student in students:
        korean_total = korean_total + student['국어']
        english_total = english_total + student['영어']
        math_total = math_total + student['수학']
    print(f'국어 평균 {korean_total / len(students):.2f}점')
    print(f'영어 평균 {english_total / len(students):.2f}점')
    print(f'수학 평균 {math_total / len(students):.2f}점')

# 셀 5: 5. 학생별 성적과 목표 명단
count = 0
for student in students:
    total = student['국어'] + student['영어'] + student['수학']
    average = total / 3
    if average >= 80:
        print(f"{student['학번']} {student['이름']} 평균 {average:.2f}점")
        count = count + 1
print(f'목표 달성 {count}명')

# 셀 6: 9. 제공 완성본과 비교하기
students = [
    {'번호': 1, '학번': '001', '이름': '서연', '국어': 55, '영어': 65, '수학': 91},
    {'번호': 2, '학번': '002', '이름': '민수', '국어': 87, '영어': 80, '수학': 67},
    {'번호': 3, '학번': '003', '이름': '도윤', '국어': 43, '영어': 77, '수학': 77},
    {'번호': 4, '학번': '004', '이름': '하준', '국어': 98, '영어': 91, '수학': 89},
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
                total = student['국어'] + student['영어'] + student['수학']
                average = total / 3
                print(f"학번 {student['학번']}  이름 {student['이름']}")
                print(f'총점 {total}점  평균 {average:.2f}점')
                found = True
                break
        if not found:
            print('없는 번호입니다. 메뉴로 돌아갑니다.')
    elif menu == '2':
        korean_total = 0
        english_total = 0
        math_total = 0
        for student in students:
            korean_total = korean_total + student['국어']
            english_total = english_total + student['영어']
            math_total = math_total + student['수학']
        print(f'국어 평균 {korean_total / len(students):.2f}점')
        print(f'영어 평균 {english_total / len(students):.2f}점')
        print(f'수학 평균 {math_total / len(students):.2f}점')
    elif menu == '3':
        count = 0
        for student in students:
            total = student['국어'] + student['영어'] + student['수학']
            average = total / 3
            if average >= 80:
                print(f"{student['학번']} {student['이름']} 평균 {average:.2f}점")
                count = count + 1
        print(f'목표 달성 {count}명')
    else:
        print('메뉴에 있는 번호를 입력하세요.')
