// LeetCode 3738: Longest Non-Decreasing Subarray After Replacing at Most One Element

function longestSubarray(nums: number[]): number {
    const n = nums.length;
    let i = 0;
    let maxLen = 1;
    let prevLen = 0;

    while (i < n) {
        let j = i;
        while (j + 1 < n && nums[j] <= nums[j + 1]) { j++ }
        const len = j - i + 1;
        maxLen = Math.max(maxLen, Math.min(len + 1, n));

        // should replace i - 1
        const canReplacePrev = i >= 2 && nums[i - 2] <= nums[i];
        // should replace i
        const canReplaceCurr = i >= 1 && i + 1 < n && nums[i - 1] <= nums[i + 1];

        if (canReplacePrev || canReplaceCurr) {
            maxLen = Math.max(maxLen, prevLen + len);
        }

        prevLen = len;
        i = j + 1;
    }

    return maxLen;
};
