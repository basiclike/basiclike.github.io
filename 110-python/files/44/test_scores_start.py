import unittest

from score_rules import calculate_average, reached_goal


class ScoreTest(unittest.TestCase):
    def test_science_85(self):
        average = calculate_average([87, 80, 67, 85])
        self.assertEqual(average, None)  # None을 내가 계산한 기대값으로 바꾼다.
        self.assertEqual(reached_goal(average), None)  # True나 False로 바꾼다.


if __name__ == '__main__':
    unittest.main()
