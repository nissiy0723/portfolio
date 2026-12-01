const textInput=document.getElementById("textInput");
const totals=document.getElementById("total");
const btn=document.getElementById("btn");
const result=document.getElementById("result");

btn.addEventListener("click",()=> {
    const input=textInput.value.split(",").map(Number);
    const total=Number(totals.value);
    let output=[];

    for(let i=0;i<input.length;i++){
        for(let j=1;j<input.length;j++) {
            for(let k=1;k<input.length;k++) {
                if(input[i]+input[j]+input[k]===total) {
                    output.push(`${input[i]}+${input[j]}+${input[k]}=${total}`);
                };
            };
        };
    };
    if(output.length===0) {
        result.textContent="該当なし";
        return;
    };
    result.textContent=output.join(",");
});