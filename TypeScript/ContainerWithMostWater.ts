// LeetCode 11: Container With Most Water

function maxArea(height: number[]): number {
    const n = height.length;
    let lo = 0;
    let hi = n - 1;
    let maxArea = -1;

    while (lo < hi) {
        if (height[lo] <= height[hi]) {
            maxArea = Math.max(maxArea, height[lo] * (hi - lo));
            lo++;
        } else {
            maxArea = Math.max(maxArea, height[hi] * (hi - lo));
            hi--;
        }
    }

    return maxArea;
}
