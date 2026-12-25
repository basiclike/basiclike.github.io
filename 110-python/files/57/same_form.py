class Application:
    def __init__(self, applicant, company, motive):
        self.applicant = applicant
        self.company = company
        self.motive = motive

    def write(self):
        print(self.applicant['이름'], self.applicant['연락처'])
        print(self.company, '지원 동기:', self.motive)


applicant = {'이름': '민수', '연락처': 'minsu@example.com'}
first = Application(applicant, '가람전자', '센서 데이터를 다루고 싶습니다.')
second = Application(applicant, '나래소프트', '학교 업무를 돕는 앱을 만들고 싶습니다.')
first.write()
second.write()
