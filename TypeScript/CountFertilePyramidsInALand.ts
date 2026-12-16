// LeetCode 2088: Count Fertile Pyramids in a Land

function countPyramids(grid: number[][]): number {
    let count = 0;
    let rows = grid.length;
    let cols = grid[0].length;

    // inverted pyramid
    for (let i = 1; i < rows; i++) {
        for (let j = 1; j < cols - 1; j++) {
            if (grid[i][j] === 1 &&
                grid[i - 1][j] > 0 &&
                grid[i - 1][j - 1] > 0 &&
                grid[i - 1][j + 1] > 0
            ) {
                grid[i][j] = Math.min(grid[i - 1][j - 1], grid[i - 1][j + 1]) + 1;
                count += grid[i][j] - 1;
            }
        }
    }

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if (grid[i][j] > 1) {
                grid[i][j] = 1;
            }
        }
    }

    // pyramid
    for (let i = rows - 2; i >= 0; i--) {
        for (let j = cols - 2; j >= 1; j--) {
            if (grid[i][j] === 1 &&
                grid[i + 1][j] > 0 &&
                grid[i + 1][j + 1] > 0 &&
                grid[i + 1][j - 1] > 0
            ) {
                grid[i][j] = Math.min(grid[i + 1][j + 1], grid[i + 1][j - 1]) + 1;
                count += grid[i][j] - 1;
            }
        }
    }

    return count;
};
