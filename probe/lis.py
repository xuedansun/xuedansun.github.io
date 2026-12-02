"""LIS (最长严格递增子序列) O(n log n) 实现 + 验证。"""
from bisect import bisect_left
import random


def lis_length(nums):
    """返回最长严格递增子序列的长度，O(n log n)。

    tails[k] = 所有长度为 k+1 的严格递增子序列中，结尾元素的最小值。
    tails 本身严格递增，因此可以用二分查找定位可替换/可扩展的位置。
    """
    tails = []
    for x in nums:
        i = bisect_left(tails, x)  # 严格递增 => 用 bisect_left
        if i == len(tails):
            tails.append(x)
        else:
            tails[i] = x
    return len(tails)


def lis_length_bruteforce(nums):
    """O(n^2) 参考实现，用于对拍。"""
    if not nums:
        return 0
    dp = [1] * len(nums)
    best = 1
    for i in range(len(nums)):
        for j in range(i):
            if nums[j] < nums[i]:
                dp[i] = max(dp[i], dp[j] + 1)
        best = max(best, dp[i])
    return best


CASES = [
    ("空数组", [], 0),
    ("单元素", [5], 1),
    ("全相同", [7, 7, 7, 7], 1),
    ("降序", [5, 4, 3, 2, 1], 1),
    ("升序", [1, 2, 3, 4, 5], 5),
    ("经典混合", [10, 9, 2, 5, 3, 7, 101, 18], 4),
    ("含负数", [-3, -1, -2, 0, 2, 1, 3], 5),
]

fail = 0
for name, data, expect in CASES:
    got = lis_length(data)
    ok = got == expect
    fail += 0 if ok else 1
    print(f"[{'PASS' if ok else 'FAIL'}] {name}: {data} -> {got} (期望 {expect})")

random.seed(20261202)
n_cmp = 0
for _ in range(2000):
    n = random.randint(0, 60)
    data = [random.randint(-20, 20) for _ in range(n)]
    a, b = lis_length(data), lis_length_bruteforce(data)
    n_cmp += 1
    if a != b:
        fail += 1
        print(f"[FAIL] 随机对拍不一致: {data} -> {a} vs {b}")
        break

print(f"随机对拍: {n_cmp} 组, 随机 seed=20261202, 失败={fail}")
print("RESULT:", "ALL PASS" if fail == 0 else f"{fail} FAILURES")
