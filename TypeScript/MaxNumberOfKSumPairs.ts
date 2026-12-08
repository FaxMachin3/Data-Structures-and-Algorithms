// LeetCode 1679: Max Number of K-Sum Pairs

function maxOperations(nums: number[], k: number): number {
    const map = new Map<number, number>();
    const n = nums.length;
    let count = 0;

    for (let i = 0; i < n; i++) {
        const complement = k - nums[i];
        const freq = map.get(complement) ?? 0;

        if (freq > 0) {
            count++;
            map.set(complement, freq - 1);
        } else {
            map.set(nums[i], (map.get(nums[i]) ?? 0) + 1);
        }
    }

    return count;
}
