// LeetCode 283: Move Zeroes

/**
 * Do not return anything. Modify nums in place.
 */
function moveZeroes(nums: number[]): void {
    let lo = 0;

    for (let hi = 0; hi < nums.length; hi++) {
        if (nums[hi] !== 0) {
            nums[lo++] = nums[hi];
        }
    }

    for (; lo < nums.length; lo++) {
        nums[lo] = 0;
    }
}
