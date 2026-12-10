// LeetCode 2295: Replace Elements in an Array

function arrayChange(nums: number[], operations: number[][]): number[] {
    const indexByNum = new Map<number, number>();

    for(let i = 0; i < nums.length; i++) {
        indexByNum.set(nums[i], i);
    }

    for(const [a, b] of operations) {
        const index = indexByNum.get(a)
        nums[index] = b;
        indexByNum.delete(a);
        indexByNum.set(b, index);
    }

    return nums;
};
