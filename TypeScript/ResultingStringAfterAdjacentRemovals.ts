// LeetCode 3561: Resulting String After Adjacent Removals

function resultingString(s: string): string {
    const stack: string[] = [];
    stack.push(s[0]);

    for (let i = 1; i < s.length; i++) {
        if (
            stack.length > 0 &&
            [1, 25].includes(Math.abs(
                s.charCodeAt(i) - stack[stack.length - 1].charCodeAt(0)
            ))
        ) {
            stack.pop();
        } else {
            stack.push(s[i]);
        }
    }

    return stack.join("");
}
