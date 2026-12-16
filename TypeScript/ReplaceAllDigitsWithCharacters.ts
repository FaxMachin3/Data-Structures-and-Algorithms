// LeetCode 1844: Replace All Digits with Characters

function replaceDigits(s: string): string {
    let result = "";

    for (let i = 0; i < s.length; i += 2) {
        result += s[i];
        if (i + 1 < s.length) {
            result += String.fromCharCode(s.charCodeAt(i) + Number(s[i + 1]))
        }
    }

    return result;
};
