import unittest

from score_rules import calculate_average, reached_goal, subject_best


class ScoreTest(unittest.TestCase):
    def test_science_85(self):
        average = calculate_average([87, 80, 67, 85])
        self.assertEqual(average, 79.75)
        self.assertFalse(reached_goal(average))

    def test_science_86(self):
        average = calculate_average([87, 80, 67, 86])
        self.assertEqual(average, 80)
        self.assertTrue(reached_goal(average))

    def test_science_87(self):
        average = calculate_average([87, 80, 67, 87])
        self.assertEqual(average, 80.25)
        self.assertTrue(reached_goal(average))

    def test_science_0(self):
        average = calculate_average([87, 80, 67, 0])
        self.assertEqual(average, 58.5)
        self.assertFalse(reached_goal(average))

    def test_best_score(self):
        students = [{'과학': 89}, {'과학': 86}, {'과학': 83}, {'과학': 82}]
        self.assertEqual(subject_best(students, '과학'), 89)


if __name__ == '__main__':
    unittest.main()
