// LeetCode 3545: Minimum Deletions for At Most K Distinct Characters

function minDeletion(s: string, k: number): number {
    const freq = new Int32Array(26);

    for (let i = 0; i < s.length; i++) {
        freq[s.charCodeAt(i) - 97]++
    }

    freq.sort();

    let minDel = 0;

    for (let i = 0; i < 26 - k; i++) {
        minDel += freq[i];
    }

    return minDel;
};
