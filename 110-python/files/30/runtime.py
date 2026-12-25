import sys

print(sys.version.split()[0])
print(sys.executable)
print("가상환경" if sys.prefix != sys.base_prefix else "기본 환경")
