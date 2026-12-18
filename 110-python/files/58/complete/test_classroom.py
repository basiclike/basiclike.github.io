import unittest

from classroom import Classroom
from student import Student


def make_minsu(science):
    return Student(2, '002', '민수', {'국어': 87, '영어': 80, '수학': 67, '과학': science})


class ClassroomTest(unittest.TestCase):
    def test_goal_boundary(self):
        for science, average, names in [(85, 79.75, []), (86, 80, ['민수']), (87, 80.25, ['민수']), (0, 58.5, [])]:
            minsu = make_minsu(science)
            self.assertEqual(minsu.average(), average)
            self.assertEqual(Classroom([minsu]).goal_students(80), names)

    def test_missing_score(self):
        classroom = Classroom([make_minsu(None)])
        self.assertIsNone(classroom.subject_average('과학'))
        self.assertEqual(classroom.goal_students(80), [])

    def test_empty_classroom(self):
        self.assertIsNone(Classroom([]).subject_average('과학'))


if __name__ == '__main__':
    unittest.main()
