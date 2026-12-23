// LeetCode 2262: Total Appeal of A String

function appealSum(s: string): number {
    const n = s.length;
    let total = 0;
    const last = new Int32Array(26).fill(-1);

    for (let i = 0; i < n; i++) {
        const index = s.charCodeAt(i) - 97;
        total += (i - last[index]) * (n - i);
        last[index] = i;
    }

    return total;
};
