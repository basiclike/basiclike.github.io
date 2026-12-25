shared_score = 85


def edit_from_menu(score):
    global shared_score
    if 0 <= score <= 100:
        shared_score = score


def edit_from_file(score):
    global shared_score
    shared_score = score


edit_from_menu(850)
print('메뉴에서 고친 뒤', shared_score)
edit_from_file(850)
print('파일에서 고친 뒤', shared_score)
