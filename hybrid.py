def fuse(rows, weight, rrf=False):
    totals = [0.0] * len(rows)
    for column, factor in enumerate([weight, 1-weight]):
        valid = [i for i,row in enumerate(rows) if row[column] > 0]
        ordered = sorted(valid, key=lambda i: -rows[i][column])
        for rank, i in enumerate(ordered, 1):
            scaled = rows[i][column]/rows[ordered[0]][column]
            totals[i] += 1/(60+rank) if rrf else factor*scaled
    return totals
