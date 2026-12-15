// LeetCode 1992: Find All Groups of Farmland

function findFarmland(land: number[][]): number[][] {
    const result: number[][] = []
    const rows = land.length;
    const cols = land[0].length;

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if (land[i][j] !== 1) continue;
            if (i > 0 && land[i - 1][j] === 1) continue
            if (j > 0 && land[i][j - 1] === 1) continue

            // bottomost
            let k = i + 1
            while (k < rows && land[k][j] === 1) { k++ }
            // rightmost
            let l = j + 1
            while (l < cols && land[i][l] === 1) { l++ }

            // cal bottom right
            result.push([i, j, k - 1, l - 1])
        }
    }

    return result;
};
