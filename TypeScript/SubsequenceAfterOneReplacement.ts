// LeetCode 3983: Subsequence After One Replacement

function canMakeSubsequence(s: string, t: string): boolean {
    const m = s.length;
    const n = t.length;

    if (m > n) return false;

    const pref = new Int32Array(m).fill(n);

    let j = 0;
    for (let i = 0; i < m; i++) {
        while (j < n && s[i] !== t[j]) { j++ }

        if (j >= n) break;

        pref[i] = j + 1;
        j++;
    }

    if (pref[m - 1] < n) return true;
    const post = new Int32Array(m).fill(-1);
    j = n - 1
    for (let i = m - 1; i >= 0; i--) {
        while (j >= 0 && s[i] !== t[j]) { j-- }

        if (j < 0) break;

        post[i] = j - 1;
        j--;
    }

    for (let i = 0; i < m; i++) {
        const leftBound = i > 0 ? pref[i - 1] : 0;
        const rightBound = i < m - 1 ? post[i + 1] : n - 1;

        if (leftBound <= rightBound) {
            return true;
        }
    }

    return false
};
