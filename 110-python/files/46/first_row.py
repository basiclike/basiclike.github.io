import csv

with open('students.csv', 'r', encoding='utf-8-sig', newline='') as file:
    reader = csv.DictReader(file)
    first = next(reader)

print(first['이름'], first['국어'], type(first['국어']))
print(first['국어'] + first['영어'])
