// LeetCode 2104: Sum of Subarray Ranges

function subArrayRanges(nums: number[]): number {
    const n = nums.length;
    let sum = 0;

    for (let i = 0; i < n; i++) {
        let largest = nums[i];
        let smallest = nums[i];
        for (let j = i + 1; j < n; j++) { // for i it will always be 0, so i + 1
            largest = Math.max(largest, nums[j]);
            smallest = Math.min(smallest, nums[j]);
            sum += (largest - smallest)
        }
    }

    return sum;
};
