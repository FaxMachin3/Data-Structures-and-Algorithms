// LeetCode 11: Container With Most Water

function maxArea(height: number[]): number {
    const n = height.length;
    let lo = 0;
    let hi = n - 1;
    let maxArea = -1;

    while (lo < hi) {
        maxArea = Math.max(
            maxArea,
            Math.min(height[lo], height[hi]) * (hi - lo)
        );

        if (height[lo] <= height[hi]) {
            lo++;
        } else {
            hi--;
        }
    }

    return maxArea;
}
