// LeetCode 1961: Check If String Is a Prefix of Array

function isPrefixString(s: string, words: string[]): boolean {
    let i = 0;
    let j = 0;

    while (i < s.length && j < words.length) {
        for (const chr of words[j++]) {
            if (s[i++] !== chr) return false
        }
    }

    return i === s.length;
};
