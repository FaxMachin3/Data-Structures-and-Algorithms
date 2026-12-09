// LeetCode 2301: Match Substring After Replacement

function matchReplacement(s: string, sub: string, mappings: string[][]): boolean {
    const map = new Map<string, Set<string>>();

    for (const [key, value] of mappings) {
        const set = map.get(key);
        if (set === undefined) {
            map.set(key, new Set([value]));
        } else {
            set.add(value);
        }
    }

    const m = s.length;
    const n = sub.length;
    let i = 0;
    let j = 0;

    while (i <= m - n) {
        if (s[i + j] === sub[j]) {
            j++;
        } else if (map.get(sub[j])?.has(s[i + j])) {
            j++;
        } else {
            i++;
            j = 0;
        }

        if (j === n) return true;
    }

    return false;
}
