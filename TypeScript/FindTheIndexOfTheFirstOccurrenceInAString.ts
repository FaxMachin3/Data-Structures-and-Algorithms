// LeetCode 28: Find the Index of the First Occurrence in a String

function strStr(haystack: string, needle: string): number {
    const m = haystack.length;
    const n = needle.length;
    const lps = new Int32Array(n);

    let i = 1;
    let prevLps = 0;

    while (i < n) {
        if (needle[prevLps] === needle[i]) {
            lps[i++] = ++prevLps;
        } else {
            if (prevLps === 0) {
                lps[i++] = 0;
            } else {
                prevLps = lps[prevLps - 1];
            }
        }
    }

    i = 0;
    let j = 0;

    while (i < m) {
        if (haystack[i] === needle[j]) {
            i++;
            j++;
        } else {
            if (j === 0) {
                i++;
            } else {
                j = lps[j - 1];
            }
        }

        if (j === n) {
            return i - n;
        }
    }

    return -1;
}
