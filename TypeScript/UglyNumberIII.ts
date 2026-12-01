// LeetCode 1201: Ugly Number III

function gcd(a: number, b: number): number {
    while (b !== 0) {
        const temp = b;
        b = a % b;
        a = temp;
    }

    return a;
}

function lcm(a: number, b: number): number {
    return (a / gcd(a, b)) * b;
}

function nthUglyNumber(n: number, a: number, b: number, c: number): number {
    let ab = lcm(a, b);
    let bc = lcm(b, c);
    let ac = lcm(a, c);
    let abc = lcm(ab, c);

    let lo = 1;
    let hi = 2_000_000_000;

    function countUpto(x: number): number {
        return Math.floor(x / a) + Math.floor(x / b) + Math.floor(x / c)
            - Math.floor(x / ab) - Math.floor(x / bc) - Math.floor(x / ac)
            + Math.floor(x / abc);
    }

    while (lo < hi) {
        const mid = lo + Math.floor((hi - lo) / 2);

        if (countUpto(mid) >= n) {
            hi = mid;
        } else {
            lo = mid + 1;
        }
    }

    return lo;
}
