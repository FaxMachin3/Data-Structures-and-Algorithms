// LeetCode 3947: Maximum Number of Items From Sale II

function maximumSaleItems(items: number[][], budget: number): number {
    const n = items.length;
    const freq = new Int32Array(n + 1);
    const factors = new Int32Array(n + 1);
    let cheapestPrice = items[0][1];

    for (const [f, p] of items) {
        freq[f] += 1;
        cheapestPrice = Math.min(cheapestPrice, p);
    }

    for (let i = 1; i <= n; i++) {
        if (freq[i] === 0) continue;

        let count = -1; // Exclude the item itself.
        for (let k = i; k <= n; k += i) {
            count += freq[k];
        }

        factors[i] = count;
    }

    const possibleItems = items
        .filter(([f, p]) =>
            p <= budget &&
            p < 2 * cheapestPrice &&
            factors[f] > 0
        )
        .sort((a, b) => a[1] - b[1]);

    let picks = 0;
    for (const [f, p] of possibleItems) {
        if (p > budget) break;

        const currPicks = Math.min(Math.floor(budget / p), factors[f]);
        picks += 2 * currPicks;
        budget -= currPicks * p;
    }

    return picks + Math.floor(budget / cheapestPrice);
}
