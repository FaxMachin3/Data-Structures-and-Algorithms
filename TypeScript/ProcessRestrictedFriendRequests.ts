// LeetCode 2076: Process Restricted Friend Requests

function friendRequests(n: number, restrictions: number[][], requests: number[][]): boolean[] {
    const parent = Int32Array.from({ length: n }, (_, i) => i);
    const size = new Int32Array(n).fill(1);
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

    function union(p1: number, p2: number): void {
        const rootP1 = find(p1);
        const rootP2 = find(p2);

        if (rootP1 === rootP2) return;

        if (size[rootP1] > size[rootP2]) {
            size[rootP1] += size[rootP2];
            parent[rootP2] = rootP1;
        } else {
            size[rootP2] += size[rootP1];
            parent[rootP1] = rootP2;
        }
    }

    for (const [p1, p2] of requests) {
        const rootP1 = find(p1);
        const rootP2 = find(p2);

        let friends = true;

        if (rootP1 !== rootP2) {
            for (const [q1, q2] of restrictions) {
                const rootQ1 = find(q1);
                const rootQ2 = find(q2);

                if (
                    (rootQ1 === rootP1 && rootQ2 === rootP2) ||
                    (rootQ1 === rootP2 && rootQ2 === rootP1)
                ) {
                    friends = false;
                    break;
                }
            }
        }

        if (friends) {
            union(p1, p2);
        }

        result.push(friends);
    }

    return result;
}
