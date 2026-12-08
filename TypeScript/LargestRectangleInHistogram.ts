// LeetCode 84: Largest Rectangle in Histogram

function largestRectangleArea(heights: number[]): number {
    let maxArea = -1;
    const stack = [0];

    for (let right = 1; right < heights.length; right++) {
        while (stack.length > 0 && heights[right] < heights[stack[stack.length - 1]]) {
            const bar = stack.pop()!;
            const left = stack.length > 0 ? stack[stack.length - 1] : -1;
            maxArea = Math.max(maxArea, heights[bar] * (right - left - 1));
        }

        stack.push(right);
    }

    while (stack.length > 0) {
        const bar = stack.pop()!;
        const left = stack.length > 0 ? stack[stack.length - 1] : -1;
        maxArea = Math.max(maxArea, heights[bar] * (heights.length - left - 1));
    }

    return maxArea;
}
