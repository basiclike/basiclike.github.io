import json
import random
from math import sqrt
from pathlib import Path

# 불러온 모듈이 어떤 파일에서 왔는지 파일 이름만 출력한다
print("random을 불러온 파일:", Path(random.__file__).name)
print("json을 불러온 파일:", Path(json.__file__).parent.name + "/" + Path(json.__file__).name)

# from으로 위치를 지정해 함수 하나만 가져와 쓴다
print("sqrt(16):", sqrt(16))
