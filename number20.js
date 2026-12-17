const textInput=document.getElementById("textInput");
const btn=document.getElementById("btn");
const result=document.getElementById("result");

btn.addEventListener("click",()=> {
    const text=textInput.value;

    let n=[];
    for(let i=0;i<text.length;i++) {
        const char=text[i];
        const last = n[n.length - 1];

    if (char === last) {
    n.pop();
    } else {
    n.push(char);
    }   
    };
    result.textContent=n.join("");
});