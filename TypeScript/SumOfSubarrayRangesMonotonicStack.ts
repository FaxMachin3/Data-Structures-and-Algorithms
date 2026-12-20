// LeetCode 2104: Sum of Subarray Ranges
// Monotonic stack

function subArrayRanges(nums: number[]): number {
    const n = nums.length;
    const nge = new Int32Array(n).fill(n);
    const pge = new Int32Array(n).fill(-1);
    const nse = new Int32Array(n).fill(n);
    const pse = new Int32Array(n).fill(-1);

    let stack = [0];

    for (let i = 1; i < n; i++) {
        while (stack.length > 0 && nums[i] > nums[stack[stack.length - 1]]) {
            const pop = stack.pop();
            nge[pop] = i;
        }
        stack.push(i);
    }

    stack = [n - 1]

    for (let i = n - 2; i >= 0; i--) {
        while (stack.length > 0 && nums[i] >= nums[stack[stack.length - 1]]) {
            const pop = stack.pop();
            pge[pop] = i;
        }
        stack.push(i);
    }

    stack = [0]

    for (let i = 1; i < n; i++) {
        while (stack.length > 0 && nums[i] < nums[stack[stack.length - 1]]) {
            const pop = stack.pop();
            nse[pop] = i;
        }
        stack.push(i);
    }

    stack = [n - 1]

    for (let i = n - 2; i >= 0; i--) {
        while (stack.length > 0 && nums[i] <= nums[stack[stack.length - 1]]) {
            const pop = stack.pop();
            pse[pop] = i;
        }
        stack.push(i);
    }

    let maxSum = 0;
    let minSum = 0;

    for (let i = 0; i < n; i++) {
        const rg = nge[i] - i;
        const lg = i - pge[i];
        const totalMax = (rg * lg) * nums[i]
        maxSum += totalMax;

        const rs = nse[i] - i;
        const ls = i - pse[i];
        const totalMin = (rs * ls) * nums[i]
        minSum += totalMin;
    }

    return maxSum - minSum;
};
