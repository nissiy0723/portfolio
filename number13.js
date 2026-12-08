const textInput=document.getElementById("textInput");
const totalInput=document.getElementById("totalInput");
const btn=document.getElementById("btn");
const result=document.getElementById("result");

btn.addEventListener("click",()=> {
const text=textInput.value.split(",").map(Number);
const total=Number(totalInput.value);
let sum=0
let start=0
for(let i=0;i<total;i++) {
    sum+=text[i];
  };
  let max = sum; 
    
  let winner = text.slice(0,total);

  for(let i=total;i<text.length;i++) {
    sum += text[i];
    sum -= text[i-total];
    if(max<sum){
        max=sum;
          start = i-total+1;
         winner = text.slice(start, start+total);
    };
}
    

result.textContent = winner.join("+")+"="+max;
});