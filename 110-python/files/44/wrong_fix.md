교사가 만든 응답 예시다. 80점 검사가 실패했다고 알리자 AI가 아래처럼 고쳤다고 가정한다.

```python
    def test_science_86(self):
        average = calculate_average([87, 80, 67, 86])
        self.assertEqual(average, 80)
        self.assertFalse(reached_goal(average))  # 검사가 통과하도록 기대값을 바꿨습니다.
```

`reached_goal`의 비교 기호는 `>`인 채로 남아 있다.
