// LeetCode 443: String Compression

function compress(chars: string[]): number {
    let index = 0;

    for (let i = 0; i < chars.length;) {
        const ch = chars[i];
        let count = 1;

        for (let j = i + 1; j < chars.length; j++) {
            if (chars[i] !== chars[j]) break;
            count++;
        }

        chars[index++] = ch;

        if (count > 1) {
            for (const digit of String(count)) {
                chars[index++] = digit;
            }
        }

        i += count;
    }

    return index;
}
