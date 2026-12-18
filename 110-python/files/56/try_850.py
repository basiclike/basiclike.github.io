from score import Score

science = Score(85)
try:
    science.score = 850
except ValueError as error:
    print(error)
print('남은 점수', science.score)
