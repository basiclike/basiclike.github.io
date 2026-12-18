from classroom import Classroom
from storage import SUBJECTS, load_csv, save_json, to_objects, to_rows

GOAL = 80


def show_student(classroom, number):
    student = classroom.find(number)
    if student is None:
        print('없는 번호입니다. 메뉴로 돌아갑니다.')
        return
    print(f'학번 {student.student_id}  이름 {student.name}')
    if student.has_missing():
        print('입력하지 않은 점수가 있어 판정을 보류합니다.')
        return
    print(f'총점 {student.total()}점  평균 {student.average():.2f}점')
    print('목표 달성' if student.average() >= GOAL else '목표 미달')


def show_subjects(classroom):
    for subject in SUBJECTS:
        average = classroom.subject_average(subject)
        if average is None:
            print(f'{subject} 평균 보류')
        else:
            print(f'{subject} 평균 {average:.2f}점')


def edit_score(classroom, number, subject, value):
    student = classroom.find(number)
    if student is None or subject not in SUBJECTS:
        print('학생 번호와 과목을 확인하세요.')
        return
    try:
        student.change_score(subject, value)
        print(f'{student.name} {subject} {student.score_of(subject)}점')
    except ValueError as error:
        print(error)


def main():
    try:
        rows, errors = load_csv('students.csv')
    except FileNotFoundError:
        print('students.csv 파일을 찾지 못했습니다. 현재 폴더를 확인하세요.')
        return
    for error in errors:
        print(error)
    classroom = Classroom(to_objects(rows))
    while True:
        print('1 개인 조회  2 과목 평균  3 목표 달성 명단  4 JSON으로 저장  5 점수 정정  0 종료')
        menu = input('메뉴 번호 ')
        if menu == '0':
            print('프로그램을 마칩니다.')
            break
        elif menu == '1':
            show_student(classroom, int(input('학생 번호 ')))
        elif menu == '2':
            show_subjects(classroom)
        elif menu == '3':
            print('목표 달성', classroom.goal_students(GOAL))
        elif menu == '4':
            if errors:
                print('확인할 값이 남아 저장하지 않았습니다.')
            else:
                save_json('students.json', to_rows(classroom.students))
                print('students.json에 저장했습니다.')
        elif menu == '5':
            edit_score(classroom, int(input('학생 번호 ')), input('과목 '), int(input('새 점수 ')))
        else:
            print('메뉴에 있는 번호를 입력하세요.')


if __name__ == '__main__':
    main()
