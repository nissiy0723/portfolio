const textInput=document.getElementById("textInput");
const btn=document.getElementById("btn");
const result=document.getElementById("result");

btn.addEventListener("click",()=> {
    const text=textInput.value.split(",").map(Number);
    let sum=0;
    let max=0;
    let winner=[];
    for(let i=0;i<text.length;i++) {
        for(let j=i+1;j<text.length;j++){
            const diff=text[j]-text[i];
            if(max<diff){
                max=diff;
                winner=[text[i],text[j]];

            }
        }
    };
    if(max===0) {
        result.textContent="該当なし";
        return;
    }else{
        result.textContent=winner.join("から")+"で"+"最大幅は"+max;
    }
})