from grades import (SUBJECTS, calculate_average, calculate_total, goal_students,
                    reached_goal, student_scores, subject_average)
from storage import load_csv, save_json


def show_student(students, number):
    for student in students:
        if student['번호'] == number:
            print(f"학번 {student['학번']}  이름 {student['이름']}")
            scores = student_scores(student)
            if None in scores:
                print('입력하지 않은 점수가 있어 판정을 보류합니다.')
                return
            average = calculate_average(scores)
            print(f'총점 {calculate_total(scores)}점  평균 {average:.2f}점')
            print('목표 달성' if reached_goal(average) else '목표 미달')
            return
    print('없는 번호입니다. 메뉴로 돌아갑니다.')


def show_subjects(students):
    for subject in SUBJECTS:
        average = subject_average(students, subject)
        if average is None:
            print(f'{subject} 평균 보류')
        else:
            print(f'{subject} 평균 {average:.2f}점')


def main():
    try:
        students, errors = load_csv('students.csv')
    except FileNotFoundError:
        print('students.csv 파일을 찾지 못했습니다. 현재 폴더를 확인하세요.')
        return
    for error in errors:
        print(error)
    while True:
        print('1 개인 조회  2 과목 평균  3 목표 달성 명단  4 JSON으로 저장  0 종료')
        menu = input('메뉴 번호 ')
        if menu == '0':
            print('프로그램을 마칩니다.')
            break
        elif menu == '1':
            show_student(students, int(input('학생 번호 ')))
        elif menu == '2':
            show_subjects(students)
        elif menu == '3':
            print('목표 달성', goal_students(students))
        elif menu == '4':
            if errors:
                print('확인할 값이 남아 저장하지 않았습니다.')
            else:
                save_json('students.json', students)
                print('students.json에 저장했습니다.')
        else:
            print('메뉴에 있는 번호를 입력하세요.')


if __name__ == '__main__':
    main()
