def raise_scores(scores, plus):
    for row in scores:
        for i in range(len(row)):
            row[i] = row[i] + plus
    return scores


scores = [[55, 65], [87, 80]]
raised = raise_scores(scores, 5)
print("올려 본 점수", raised)
print("원래 점수", scores)
