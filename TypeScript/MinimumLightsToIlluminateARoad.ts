// LeetCode 3964: Minimum Lights to Illuminate a Road

function minLights(lights: number[]): number {
    const n = lights.length;
    const diff = new Int32Array(n + 3);

    for (let i = 0; i < n; i++) {
        const v = lights[i];
        if (v === 0) continue;
        diff[Math.max(0, i - v)]++;
        diff[Math.min(n, i + v + 1)]--;
    }

    let active = 0;
    let minLights = 0;

    for (let i = 0; i < n; i++) {
        active += diff[i];
        if (active === 0) {
            minLights++;
            active++;
            diff[i + 3]--;
        }
    }

    return minLights;
};
