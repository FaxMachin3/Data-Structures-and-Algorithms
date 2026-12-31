// LeetCode 1791: Find Center of Star Graph

function findCenter(edges: number[][]): number {
    const [a, b] = edges[0];
    return edges[1].includes(a) ? a : b;
};
