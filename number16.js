const textInput=document.getElementById("textInput");
const totalInput=document.getElementById("totalInput");
const btn=document.getElementById("btn");
const result=document.getElementById("result");

btn.addEventListener("click",()=> {
    const text=textInput.value.trim();
    const total=Number(totalInput.value);
    let counts={};
    let left=0;
    let start=0;
    let max=0;
    let distinct = 0;
    for(let i=0;i<text.length;i++) {
        const char=text[i];
      counts[char] = (counts[char] || 0) + 1;
      if(counts[char]===1) {
        distinct++;
      }
        while(distinct>total) {
            counts[text[left]]--;
             if(counts[text[left]] === 0){
                distinct--;
         }
            left++;
        };
        const length=i-left+1;
        if(length>max) {
            max=length;
            start=left;
        };
    };
    const winner=text.slice(start,start+max);
    result.textContent=winner+"で"+max+"個です"


});