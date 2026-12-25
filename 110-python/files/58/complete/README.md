# 성적 관리 프로그램

가상 학생 네 명의 성적을 조회하는 프로그램입니다. 파이썬 3만 있으면 되고 따로 설치할 패키지는 없습니다.

## 실행하기

1. 터미널에서 이 폴더로 이동합니다. `main.py`와 `students.csv`가 같은 폴더에 있어야 합니다.
2. 가상환경을 만들고 켭니다.
   - Windows PowerShell: `py -m venv .venv` 다음에 `.venv\Scripts\Activate.ps1`
   - macOS와 Linux 터미널: `python3 -m venv .venv` 다음에 `source .venv/bin/activate`
3. `python main.py`를 실행합니다.

## 확인하기

메뉴에서 `1`, 학생 번호에 `2`를 입력하면 `총점 320점  평균 80.00점`이 나옵니다. `0`을 입력하면 끝납니다.

검사는 `python -m unittest`로 실행합니다. 마지막 줄에 `OK`가 나와야 합니다.
