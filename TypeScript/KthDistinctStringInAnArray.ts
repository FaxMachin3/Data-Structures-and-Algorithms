// LeetCode 2053: Kth Distinct String in an Array

function kthDistinct(arr: string[], k: number): string {
    const map = new Map<string, number>();

    for(const str of arr) {
        map.set(str, (map.get(str) ?? 0) + 1);
    }

    for(const key of map.keys()) {
        if(map.get(key) === 1) k--;
        if(k === 0) return key;
    }

    return "";
};
