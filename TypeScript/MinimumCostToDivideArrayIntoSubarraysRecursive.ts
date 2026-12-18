// LeetCode 3500: Minimum Cost to Divide Array Into Subarrays
// Recursive DP with memoization

function minimumCost(nums: number[], cost: number[], k: number): number {
    const n = nums.length; // equals cost's length
    const preSumNums = new Int32Array(n);
    preSumNums[0] = nums[0];
    const preSumCosts = new Int32Array(n);
    preSumCosts[0] = cost[0];
    for (let i = 1; i < n; i++) {
        preSumNums[i] += preSumNums[i - 1] + nums[i]
        preSumCosts[i] += preSumCosts[i - 1] + cost[i]
    }
    const dp = new Array<number>(n).fill(Infinity);

    function minimumCostHelper(l: number): number {
        if (l === n) {
            return 0;
        }

        if (dp[l] !== Infinity) return dp[l];

        for (let r = l; r < n; r++) {
            const rangeSum = preSumNums[r];
            const rangeCost = preSumCosts[r] - (l > 0 ? preSumCosts[l - 1] : 0);
            const rangeCostTillLast = preSumCosts[n - 1] - (l > 0 ? preSumCosts[l - 1] : 0); // i * rangeCost

            const currCost = (rangeSum * rangeCost) + (k * rangeCostTillLast) + minimumCostHelper(r + 1);
            dp[l] = Math.min(dp[l], currCost);
        }

        return dp[l]
    }

    return minimumCostHelper(0);
};
