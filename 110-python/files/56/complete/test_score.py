import unittest

from score import Score


class ScoreRuleTest(unittest.TestCase):
    def test_create(self):
        self.assertEqual(Score(0).score, 0)
        self.assertEqual(Score(100).score, 100)
        for value in [-1, 101]:
            with self.assertRaises(ValueError):
                Score(value)

    def test_keep_previous_score(self):
        science = Score(85)
        for value in [-1, 101, 850]:
            with self.assertRaises(ValueError):
                science.score = value
            self.assertEqual(science.score, 85)


if __name__ == '__main__':
    unittest.main()
