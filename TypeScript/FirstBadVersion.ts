// LeetCode 278: First Bad Version

var solution = function (isBadVersion: (version: number) => boolean) {
    function binarySearch(lo: number, hi: number) {
        while(lo < hi) {
            const mid = lo + Math.floor((hi - lo) / 2)
            if(!isBadVersion(mid)) {
                lo = mid + 1;
            } else {
                hi = mid;
            }
        }

        return lo;
    }

    return function (n: number): number {
        return binarySearch(1, n);
    };
};
