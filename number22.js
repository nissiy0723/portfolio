const textInput=document.getElementById("textInput");
const btn=document.getElementById("btn");
const result=document.getElementById("result");

btn.addEventListener("click",()=> {
    const text=textInput.value.split(",").map(Number);
    let stack=[];
    let answer=new Array(text.length).fill(0);

    for(let i=0;i<text.length;i++) {
        let num=text[i];
        while(stack.length>0&&
            num>text[stack[stack.length-1]]
        ) {
            const top=stack.pop();
            answer[top]=i-top;
        }
        stack.push(i);
    }
    
    result.textContent=answer.join(",");
});