// LeetCode 3732: Maximum Product of Three Elements After One Replacement

function maxProduct(nums: number[]): number {
    let firstLargest = 0;
    let secondLargest = 0;

    for (const num of nums) {
        const absNum = Math.abs(num);
        if (absNum > firstLargest) {
            secondLargest = firstLargest;
            firstLargest = absNum;
        } else if (absNum > secondLargest) {
            secondLargest = absNum;
        }
    }

    return firstLargest * secondLargest * 100_000;
};
