// LeetCode 3842: Toggle Light Bulbs

function toggleLightBulbs(bulbs: number[]): number[] {
    const bulbsState = new Uint8Array(101);

    for(const bulb of bulbs) {
        bulbsState[bulb] ^= 1;
    }

    const result = [];
    for(let bulb = 1; bulb <= 100; bulb++) {
        if(bulbsState[bulb] === 1) result.push(bulb)
    }
    return result;
};
