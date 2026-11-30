// LeetCode 1357: Apply Discount Every n Orders

class Cashier {
    private readonly n: number;
    private readonly discountMultiplier: number;
    private readonly priceById = new Uint16Array(201);
    private customerCount: number;

    constructor(n: number, discount: number, products: number[], prices: number[]) {
        this.n = n;
        this.discountMultiplier = (100 - discount) / 100;
        products.forEach((id, i) => this.priceById[id] = prices[i]);
        this.customerCount = 0;
    }

    getBill(product: number[], amount: number[]): number {
        let totalAmount = 0;
        this.customerCount += 1;

        for (let i = 0; i < product.length; i++) {
            totalAmount += this.priceById[product[i]] * amount[i];
        }

        if (this.customerCount === this.n) {
            totalAmount *= this.discountMultiplier;
            this.customerCount = 0;
        }

        return totalAmount;
    }
}

/**
 * Your Cashier object will be instantiated and called as such:
 * var obj = new Cashier(n, discount, products, prices)
 * var param_1 = obj.getBill(product, amount)
 */
