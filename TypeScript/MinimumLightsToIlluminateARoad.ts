// LeetCode 3964: Minimum Lights to Illuminate a Road

function minLights(lights: number[]): number {
    const n = lights.length;
    const cummulativeSum = new Int32Array(n);

    for (let i = 0; i < n; i++) {
        const v = lights[i];
        if (v <= 0) continue;
        const left = Math.max(0, i - v)
        const right = Math.min(n - 1, i + v)
        cummulativeSum[left] += 1
        if (right + 1 < n) cummulativeSum[right + 1] -= 1
    }

    for (let i = 1; i < n; i++) {
        cummulativeSum[i] += cummulativeSum[i - 1]
    }

    let minLights = 0;

    for (let i = 0; i < n; i++) {
        if (cummulativeSum[i] === 0) {
            minLights++;
            i += 2 // i++ adds 1
        }
    }

    return minLights;
};
