// LeetCode 3530: Maximum Profit from Valid Topological Order in DAG

function countSetBits(n: number): number {
    let count = 0;
    let num = n >>> 0; // Coerce to unsigned 32-bit integer

    while (num > 0) {
        num &= num - 1;
        count++;
    }

    return count;
}

function maxProfit(n: number, edges: number[][], score: number[]): number {
    const adjList = new Map<number, number[]>();
    const inDeg = new Int32Array(n);
    const memo = new Array<number>(1 << n).fill(-1);

    for (const [u, v] of edges) {
        if (!adjList.has(u)) {
            adjList.set(u, [])
        }
        adjList.get(u).push(v)
        inDeg[v]++;
    }

    function helper(mask: number) {
        if (mask === (1 << n) - 1) return 0;

        if (memo[mask] !== -1) return memo[mask]

        const currPos = countSetBits(mask) + 1;
        let max = 0;

        for (let i = 0; i < n; i++) {
            if (mask & (1 << i)) continue;
            if (inDeg[i] !== 0) continue;

            const children = (adjList.get(i) ?? [])

            for (const child of children) {
                inDeg[child]--;
            }

            max = Math.max(max, score[i] * currPos + helper(mask | (1 << i)))

            for (const child of children) {
                inDeg[child]++;
            }
        }

        memo[mask] = max
        return memo[mask];
    }

    return helper(0)
};
