class Score:
    def __init__(self, value):
        self.set_score(value)

    def get_score(self):
        return self.__score

    def set_score(self, value):
        if value < 0 or value > 100:
            raise ValueError('점수는 0부터 100까지 입력합니다.')
        self.__score = value
