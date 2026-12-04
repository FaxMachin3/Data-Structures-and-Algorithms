// LeetCode 1202: Smallest String With Swaps

function smallestStringWithSwaps(s: string, pairs: number[][]): string {
    if (pairs.length === 0) return s;

    const n = s.length;
    const parent = Int32Array.from({ length: n }, (_, i) => i);
    const size = new Int32Array(n).fill(1);

    function find(p: number): number {
        let root = p;
        while (root !== parent[root]) {
            root = parent[root];
        }

        while (p !== root) {
            const temp = parent[p];
            parent[p] = root;
            p = temp;
        }

        return root;
    }

    function union(p: number, q: number) {
        const rootP = find(p);
        const rootQ = find(q);

        if (rootP === rootQ) return;

        if (size[rootP] > size[rootQ]) {
            size[rootP] += size[rootQ];
            parent[rootQ] = rootP;
        } else {
            size[rootQ] += size[rootP];
            parent[rootP] = rootQ;
        }
    }

    for (const [p, q] of pairs) {
        union(p, q);
    }

    const result = s.split("");
    const indicesByRoot = new Map<number, number[]>();

    for (let i = 0; i < n; i++) {
        const root = find(i);

        const value = indicesByRoot.get(root);
        if (value === undefined) {
            indicesByRoot.set(root, [i]);
        } else {
            value.push(i);
        }
    }

    const alphabets = "abcdefghijklmnopqrstuvwxyz";
    const counts = new Int32Array(26);

    for (const indices of indicesByRoot.values()) {
        for (const i of indices) {
            counts[s.charCodeAt(i) - 97] += 1;
        }

        let letter = 0;
        for (let index of indices) {
            while (counts[letter] === 0) letter++;

            result[index] = alphabets[letter];
            counts[letter]--;
        }
    }

    return result.join("");
}
