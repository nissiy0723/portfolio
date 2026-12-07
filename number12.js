const textInput=document.getElementById("textInput");
const btn=document.getElementById("btn");
const result=document.getElementById("result");

btn.addEventListener("click",()=> {
    const text=textInput.value.split(",").map(Number);
    let sum=0;
    let max=-Infinity;
    let start=0
    let winner=[];
    for(let i=0;i<text.length;i++) {
        sum+=text[i];
        if(sum<text[i]){
            sum=text[i]
            start=i;
        };
        if(max<sum){
            max=sum;
            const a=text.slice(start,i+1);
            winner=[a.join("+")+"="+max];
        };
    };
    result.textContent=winner;
});