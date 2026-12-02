const textInput = document.getElementById("textInput");
const btn = document.getElementById("btn");
const result = document.getElementById("result");

btn.addEventListener("click", () => {
    const input = textInput.value.split(",").map(Number);
    let max = -Infinity;
    let winner = [];

    if (input.length < 3) {
        result.textContent = "3つ以上の数字を入力してください";
        return;
    }

    for (let i = 0; i < input.length - 2; i++) {
        const sum = input[i] + input[i+1] + input[i+2];

        if (sum > max) {
            max = sum;
            winner = [input[i], input[i+1], input[i+2]];
        }
    }

    result.textContent = `${winner.join(" + ")} = ${max}`;
});