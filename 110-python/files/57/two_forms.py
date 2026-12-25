class PlanFirstApplication:  # 가람전자 양식: 입사 후 포부를 먼저 쓴다
    def __init__(self, applicant, motive, plan):
        self.applicant = applicant
        self.motive = motive
        self.plan = plan

    def write_profile(self):
        print("이름", self.applicant["이름"])
        print("연락처", self.applicant["연락처"])

    def write(self):
        self.write_profile()
        print("입사 후 포부", self.plan)
        print("지원 동기", self.motive)


class ShortApplication:  # 나래소프트 양식: 지원 동기만 쓴다
    def __init__(self, applicant, motive, plan):
        self.applicant = applicant
        self.motive = motive
        self.plan = plan

    def write_profile(self):
        print("이름", self.applicant["이름"])
        print("연락처", self.applicant["연락처"])

    def write(self):
        self.write_profile()
        print("지원 동기", self.motive)


applicant = {"이름": "민수", "연락처": "minsu@example.com"}
motive = "센서 데이터를 다루고 싶습니다."
plan = "첫 해에 검사 도구를 만들겠습니다."

print("[가람전자]")
PlanFirstApplication(applicant, motive, plan).write()
print("[나래소프트]")
ShortApplication(applicant, motive, plan).write()
