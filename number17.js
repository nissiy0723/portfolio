const textInput = document.getElementById("textInput");
const targetInput = document.getElementById("targetInput");
const btn = document.getElementById("btn");
const result = document.getElementById("result");

btn.addEventListener("click", () => {
    const text = textInput.value.trim();
    const target = targetInput.value.trim();

    if (target.length === 0) {
        result.textContent = "必要な文字を入力してください";
        return;
    }

    let counts = {};
    let need = {};
    let left = 0;
    let distinct = 0;
    let min = Infinity;
    let start = 0;

    for(let i=0;i<target.length;i++) {
        const t = target[i];
        need[t] = (need[t] || 0) + 1;
    }

    const required = Object.keys(need).length;

    for(let i=0;i<text.length;i++) {
        const char = text[i];

        counts[char] = (counts[char] || 0) + 1;

        if(need[char] === counts[char]) {
            distinct++;
        }

        while(distinct === required) {
            const length = i-left+1;

            if(length < min) {
                min = length;
                start = left;
            }

            const removed = text[left];

            counts[removed]--;

            if(counts[removed] === need[removed]-1) {
                distinct--;
            }

            left++;
        }
    }

    if(min === Infinity) {
        result.textContent = "該当なし";
        return;
    }

    const n = text.slice(start,start+min);

    result.textContent = "最短区間は"+n+"で"+min+"文字です";
});