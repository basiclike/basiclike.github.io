import os
import tempfile
import unittest

from storage import load_csv, to_score

HEADER = '번호,학번,이름,국어,영어,수학,과학\n'


class StorageTest(unittest.TestCase):
    def load_text(self, rows):
        with tempfile.TemporaryDirectory() as folder:
            path = os.path.join(folder, 'students.csv')
            with open(path, 'w', encoding='utf-8') as file:
                file.write(HEADER + rows)
            return load_csv(path)

    def test_zero_and_blank(self):
        self.assertEqual(to_score('0'), 0)
        self.assertIsNone(to_score(''))

    def test_text_score(self):
        students, errors = self.load_text('3,003,도윤,43,결시,77,83\n')
        self.assertEqual(students, [])
        self.assertEqual(errors, ['3번 영어 값 확인: 결시'])

    def test_out_of_range(self):
        students, errors = self.load_text('4,004,하준,98,91,101,82\n')
        self.assertEqual(students, [])
        self.assertEqual(errors, ['4번 수학 값 확인: 101'])

    def test_normal_row(self):
        students, errors = self.load_text('2,002,민수,87,80,67,86\n')
        self.assertEqual(len(students), 1)
        self.assertEqual(errors, [])

    def test_missing_file(self):
        with self.assertRaises(FileNotFoundError):
            load_csv('no_file.csv')


if __name__ == '__main__':
    unittest.main()
