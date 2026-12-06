// LeetCode 2097: Valid Arrangement of Pairs

function validArrangement(pairs: number[][]): number[][] {
    const result: number[][] = [];
    const adjList = new Map<number, number[]>();
    const outDeg = new Map<number, number>();
    const inDeg = new Map<number, number>();

    for (const [start, end] of pairs) {
        const neighbors = adjList.get(start) ?? [];
        neighbors.push(end);
        adjList.set(start, neighbors);
        outDeg.set(start, (outDeg.get(start) ?? 0) + 1);
        inDeg.set(end, (inDeg.get(end) ?? 0) + 1);
    }

    let startNode = pairs[0][0];

    for (const [node, degree] of outDeg) {
        if (degree - (inDeg.get(node) ?? 0) === 1) {
            startNode = node;
            break;
        }
    }

    function dfs(graph: Map<number, number[]>, startNode: number): number[] {
        const stack = [startNode];
        const order: number[] = [];

        while (stack.length > 0) {
            const node = stack[stack.length - 1];
            const neighbors = graph.get(node);

            if (neighbors && neighbors.length > 0) {
                stack.push(neighbors.pop()!);
            } else {
                order.push(stack.pop()!);
            }
        }

        return order;
    }

    const path = dfs(adjList, startNode);

    for (let i = path.length - 1; i > 0; i--) {
        result.push([path[i], path[i - 1]]);
    }

    return result;
}
