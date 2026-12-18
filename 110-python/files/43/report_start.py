students = [
    {'번호': 1, '학번': '001', '이름': '서연', '국어': 55, '영어': 65, '수학': 91, '과학': 89},
    {'번호': 2, '학번': '002', '이름': '민수', '국어': 87, '영어': 80, '수학': 67, '과학': 86},
    {'번호': 3, '학번': '003', '이름': '도윤', '국어': 43, '영어': 77, '수학': 77, '과학': 83},
    {'번호': 4, '학번': '004', '이름': '하준', '국어': 98, '영어': 91, '수학': 89, '과학': 82},
]

SUBJECTS = ['국어', '영어', '수학', '과학']
GOAL = 80


def calculate_total(scores):
    total = 0
    for score in scores:
        total = total + score
    return total


def calculate_average(scores):
    return calculate_total(scores) / len(scores)


def reached_goal(average):
    return average >= GOAL


# 여기에 과목별 평균, 과목별 최고점, 목표 달성 명단, 출력 함수를 하나씩 더한다.
