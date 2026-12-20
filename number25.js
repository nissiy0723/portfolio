const textInput=document.getElementById("textInput");
const btn=document.getElementById("btn");
const result=document.getElementById("result");
const totalInput=document.getElementById("totalInput");

btn.addEventListener("click",()=> {
    const text=textInput.value.split(",").map(Number);
    const total=Number(totalInput.value);
    let left=0;
    let right=text.length-1;
    let answer=-1;
 
    while(left<=right) {
        const mid=Math.floor((left+right)/2);
        if(text[mid]<total) {
            left=mid+1;
        }else if(text[mid]>total) {
            right=mid-1;
        }else{
            answer=mid;
            break;
        }
    }
    if(left>right) {
        answer=left;
    }
    result.textContent=answer;
});