// LeetCode 643: Maximum Average Subarray I

function findMaxAverage(nums: number[], k: number): number {
    const n = nums.length;
    let windowSum = 0;
    let maxAvg = -Infinity;

    for (let i = 0; i < k; i++) {
        windowSum += nums[i];
    }

    for (let i = 0; i <= n - k; i++) {
        windowSum -= i > 0 ? nums[i - 1] : 0;
        maxAvg = Math.max(maxAvg, windowSum / k);
        windowSum += i + k < n ? nums[i + k] : 0;
    }

    return maxAvg;
}
