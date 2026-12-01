// LeetCode 2076: Process Restricted Friend Requests
// Union-Find with blocked sets for each component.

function friendRequests(n: number, restrictions: number[][], requests: number[][]): boolean[] {
    const parent = Int32Array.from({ length: n }, (_, i) => i);
    const size = new Int32Array(n).fill(1);
    const blocked = Array.from({ length: n }, () => new Set<number>());
    const result: boolean[] = [];

    function find(p: number): number {
        let root = p;

        while (root !== parent[root]) {
            root = parent[root];
        }

        while (p !== root) {
            const next = parent[p];
            parent[p] = root;
            p = next;
        }

        return root;
    }

    function union(p1: number, p2: number) {
        let rootP1 = find(p1);
        let rootP2 = find(p2);

        if (rootP1 === rootP2) return;

        if (size[rootP1] < size[rootP2]) {
            [rootP1, rootP2] = [rootP2, rootP1];
        }

        // rootP1 absorbs rootP2.
        for (const other of blocked[rootP2]) {
            blocked[rootP1].add(other);

            // Update the restriction in the other group's set too.
            blocked[other].delete(rootP2);
            blocked[other].add(rootP1);
        }

        blocked[rootP2].clear();
        parent[rootP2] = rootP1;
        size[rootP1] += size[rootP2];
    }

    for (const [p1, p2] of restrictions) {
        blocked[p1].add(p2);
        blocked[p2].add(p1);
    }

    for (const [p1, p2] of requests) {
        const rootP1 = find(p1);
        const rootP2 = find(p2);

        let friends = !blocked[rootP1].has(rootP2);

        if (friends) {
            union(p1, p2);
        }

        result.push(friends);
    }

    return result;
}
