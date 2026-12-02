"""最长严格递增子序列 (LIS) 长度, O(n log n).

思路: 贪心 + 二分 (patience sorting)
- tails[i] 表示长度为 i+1 的严格递增子序列可能的最小结尾值。
- tails 严格递增(性质可证), 因此可以用 bisect_left 二分定位。
- 对每个 x: 找到第一个 >= x 的位置 p, 用 x 覆盖 tails[p];
  若 p == len(tails) 则追加。用 bisect_left 保证严格递增(相等时替换而非追加)。
- 答案即 len(tails)。时间 O(n log n), 空间 O(n)。
"""
from bisect import bisect_left


def lis_length(nums):
    """返回整数列表 nums 的最长严格递增子序列的长度。"""
    tails = []
    for x in nums:
        p = bisect_left(tails, x)  # 第一个 >= x 的位置 => 严格递增
        if p == len(tails):
            tails.append(x)
        else:
            tails[p] = x
    return len(tails)


def lis_length_dp(nums):
    """O(n^2) 参考实现, 仅用于交叉验证。"""
    if not nums:
        return 0
    dp = [1] * len(nums)
    for i in range(len(nums)):
        for j in range(i):
            if nums[j] < nums[i]:
                dp[i] = max(dp[i], dp[j] + 1)
    return max(dp)


if __name__ == "__main__":
    import random
    import sys

    cases = [
        ("空数组", [], 0),
        ("单元素", [42], 1),
        ("全相同", [7, 7, 7, 7, 7], 1),
        ("降序", [9, 7, 5, 3, 1], 1),
        ("升序", [1, 2, 3, 4, 5], 5),
        ("经典混合", [10, 9, 2, 5, 3, 7, 101, 18], 4),
        ("负数", [-5, -3, -10, 0, 1], 4),
        ("随机 2000 元素(对拍)", None, None),
    ]

    ok = True
    for name, arr, expect in cases:
        if arr is None:
            arr = [random.randint(-500, 500) for _ in range(2000)]
            got = lis_length(arr)
            ref = lis_length_dp(arr)
            expect = ref
            label = f"{name} O(nlogn)={got} O(n^2)={ref}"
        else:
            got = lis_length(arr)
            label = f"{name} -> {got} (期望 {expect})"
        passed = got == expect
        ok = ok and passed
        print(("PASS" if passed else "FAIL"), label)

    # 随机对拍 300 组小数组
    mismatch = 0
    for _ in range(300):
        n = random.randint(0, 12)
        a = [random.randint(-10, 10) for _ in range(n)]
        if lis_length(a) != lis_length_dp(a):
            mismatch += 1
            print("FAIL mismatch:", a)
    print("随机对拍 300 组, 不一致数 =", mismatch)
    ok = ok and mismatch == 0

    print("ALL TESTS PASSED" if ok else "SOME TESTS FAILED")
    sys.exit(0 if ok else 1)
