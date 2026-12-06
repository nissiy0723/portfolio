const textInput = document.getElementById("textInput");
const totalInput = document.getElementById("totalInput");
const btn = document.getElementById("btn");
const result = document.getElementById("result");

btn.addEventListener("click", () => {
    const text = textInput.value.split(",").map(Number);
    const total = Number(totalInput.value);
    let output = [];

    for (let i = 0; i < text.length; i++) {
        let sum = 0;

        for (let j = i; j < text.length; j++) {
            sum += text[j];

            if (sum === total) {
                const answer = text.slice(i, j + 1);
                output.push(answer.join("+") + "=" + sum);
            }
        }
    }

    if (output.length === 0) {
        result.textContent = "該当なし";
        return;
    }

    result.textContent = output.join("、");
});