// LeetCode 2256: Minimum Average Difference

function minimumAverageDifference(nums: number[]): number {
    const n = nums.length;
    let totalSum = 0;
    let leftSum = 0;
    const minAvgAt = [Infinity, 0];

    for (let i = 0; i < n; i++) {
        totalSum += nums[i];
    }

    for (let i = 0; i < n; i++) {
        leftSum += nums[i];
        const leftSumAvg = Math.floor(leftSum / (i + 1));
        const rightSum = totalSum - leftSum;
        const rightSumAvg = i === n - 1 ? 0 : Math.floor(rightSum / (n - i - 1));
        const currAvg = Math.abs(leftSumAvg - rightSumAvg);

        if (currAvg < minAvgAt[0]) {
            if (currAvg === 0) return i;
            minAvgAt[0] = currAvg;
            minAvgAt[1] = i;
        }
    }

    return minAvgAt[1];
}
