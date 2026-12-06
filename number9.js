const textInput =document.getElementById("textInput");
const btn=document.getElementById("btn");
const result=document.getElementById("result");

btn.addEventListener("click",()=> {
    const text=textInput.value.split(",").map(Number);

   
    let max=-Infinity;
    let output=[];

    for(let i=0;i<text.length;i++) {
         let sum=0;
         for(let j=i;j<text.length;j++) {
            sum+=text[j];

            if(sum>max){
                max=sum;
                const a=text.slice(i,j+1);
                output=[a.join("+")+"="+sum];
            };
         };
       
    };  
    if(output.length===0) {
            result.textContent="該当なし"
            return;
         }
         result.textContent=output.join("、");
});