import bisect

def longest_increasing_subsequence_length(arr):
    tails = []
    for x in arr:
        pos = bisect.bisect_left(tails, x)  # strictly increasing -> bisect_left
        if pos == len(tails):
            tails.append(x)
        else:
            tails[pos] = x
    return len(tails)

tests = [
    ([10, 9, 2, 5, 3, 7, 101, 18], 4),
    ([0, 1, 0, 3, 2, 3], 4),
    ([7, 7, 7, 7], 1),
    ([], 0),
    ([1, 2, 3, 4, 5], 5),
    ([5, 4, 3, 2, 1], 1),
]
ok = True
for arr, exp in tests:
    got = longest_increasing_subsequence_length(arr)
    status = "PASS" if got == exp else "FAIL"
    if got != exp:
        ok = False
    print(status, "arr=", arr, "expected=", exp, "got=", got)
print("ALL_" + ("PASS" if ok else "FAIL"))
