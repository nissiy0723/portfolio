const textInput = document.getElementById("textInput");
const totalInput = document.getElementById("totalInput");
const btn = document.getElementById("btn");
const result = document.getElementById("result");

btn.addEventListener("click", () => {
    const text = textInput.value.split(",").map(Number);
    const total = Number(totalInput.value);

    let dp = new Array(total + 1).fill(Infinity);
    dp[0] = 0;

    for (let i = 1; i <= total; i++) {
        for (let j = 0; j < text.length; j++) {
            const coin = text[j];

            if (i >= coin) {
                const count = dp[i - coin] + 1;

                if (count < dp[i]) {
                    dp[i] = count;
                }
            }
        }
    }

    if (dp[total] === Infinity) {
        result.textContent = -1;
    } else {
        result.textContent = dp[total];
    }
});