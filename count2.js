const textInput=document.getElementById("textInput");
const btn=document.getElementById("btn");
const result=document.getElementById("result");

btn.addEventListener("click",()=> {
   const input = textInput.value.split(",").map(Number);
   
    if (textInput.value.trim() === "") {
    result.textContent = "数字を入力してください";
    return;
}
    let count=1
    let max=0
    let start=0;

    for(let i=0;i<input.length;i++) {
        if(input[i]>input[i-1]){
            count++
        }else{
            count=1;
        };
         if (count > max) {
            max = count;
            start = i - count + 1;
        }
    }

    const winner = input.slice(start, start + max);

    result.textContent = winner.join(" → ") + " の" + max + "個です";
});