// LeetCode 2086: Minimum Number of Food Buckets to Feed the Hamsters

function minimumBuckets(hamsters: string): number {
    let totalBuckets = 0;

    for (let i = 0; i < hamsters.length; i++) {
        if (hamsters[i] !== 'H') continue;

        if (hamsters[i + 1] === '.') {
            totalBuckets++;
            i += 2; // The loop increment moves to i + 3.
        } else if (hamsters[i - 1] === '.') {
            totalBuckets++;
        } else {
            return -1;
        }
    }

    return totalBuckets;
}
