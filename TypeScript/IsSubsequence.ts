// LeetCode 392: Is Subsequence

function isSubsequence(s: string, t: string): boolean {
    if (s.length === 0) return true;

    let i = 0;

    for (let j = 0; j <= t.length; j++) {
        if (i === s.length) return true;
        if (s[i] === t[j]) i++;
    }

    return false;
}
