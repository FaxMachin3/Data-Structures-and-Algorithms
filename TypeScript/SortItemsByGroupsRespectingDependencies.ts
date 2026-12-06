// LeetCode 1203: Sort Items by Groups Respecting Dependencies

function sortItems(n: number, m: number, group: number[], beforeItems: number[][]): number[] {
    let groupCount = m;

    for (let i = 0; i < group.length; i++) {
        if (group[i] === -1) group[i] = groupCount++;
    }

    const itemGraph: number[][] = Array.from({ length: n }, () => []);
    const groupGraph: number[][] = Array.from({ length: groupCount }, () => []);
    const itemIndegree = new Int32Array(n);
    const groupIndegree = new Int32Array(groupCount);

    for (let item = 0; item < n; item++) {
        const currGroup = group[item];

        for (const prevItem of beforeItems[item]) {
            const prevGroup = group[prevItem];

            if (currGroup === prevGroup) {
                itemGraph[prevItem].push(item);
                itemIndegree[item]++;
            } else {
                groupGraph[prevGroup].push(currGroup);
                groupIndegree[currGroup]++;
            }
        }
    }

    function topologicalSort(graph: number[][], indegree: Int32Array): number[] {
        const order: number[] = [];

        for (let i = 0; i < graph.length; i++) {
            if (indegree[i] === 0) order.push(i);
        }

        for (let i = 0; i < order.length; i++) {
            const node = order[i];
            for (const next of graph[node]) {
                if (--indegree[next] === 0) order.push(next);
            }
        }

        return order;
    }

    const groupOrder = topologicalSort(groupGraph, groupIndegree);
    if (groupOrder.length !== groupCount) return [];

    const itemOrder = topologicalSort(itemGraph, itemIndegree);
    if (itemOrder.length !== n) return [];

    const itemsByGroupOrder: number[][] = Array.from({ length: groupCount }, () => []);

    for (const item of itemOrder) {
        const g = group[item];
        itemsByGroupOrder[g].push(item);
    }

    const result: number[] = [];

    for (const g of groupOrder) {
        for (const item of itemsByGroupOrder[g]) {
            result.push(item);
        }
    }

    return result;
}
