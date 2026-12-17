// LeetCode 3872: Longest Arithmetic Sequence After Changing At Most One Element

function longestArithmetic(nums: number[]): number {
    const n = nums.length;
    let maxLen = 2;
    let prevSeq = 0;
    const pre = new Int32Array(n).fill(2);
    pre[0] = 1;
    const suf = new Int32Array(n).fill(2);
    suf[n - 1] = 1;

    for (let i = 2; i < n; i++) {
        if (nums[i] - nums[i - 1] === nums[i - 1] - nums[i - 2]) {
            pre[i] = pre[i - 1] + 1;
        }
    }

    for (let i = n - 3; i >= 0; i--) {
        if (nums[i] - nums[i + 1] === nums[i + 1] - nums[i + 2]) {
            suf[i] = suf[i + 1] + 1;
        }
    }

    for (let i = 0; i < n; i++) {
        const left = i > 0 ? pre[i - 1] : 0;
        const right = i + 1 < n ? suf[i + 1] : 0;

        maxLen = Math.max(maxLen, left + 1, right + 1);

        if (i === 0 || i === n - 1) continue;

        const gap = nums[i + 1] - nums[i - 1];

        if (gap % 2 !== 0) continue;

        const diff = gap / 2;

        const leftLen = i > 1 && nums[i - 1] - nums[i - 2] === diff ? left : 1
        const rightLen = i + 2 < n && nums[i + 2] - nums[i + 1] === diff ? right : 1

        maxLen = Math.max(maxLen, leftLen + rightLen + 1)
    }

    return maxLen;
};
