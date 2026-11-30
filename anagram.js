const textInput=document.getElementById("textInput");
const Input=document.getElementById("Input");
const btn=document.getElementById("btn");
const result=document.getElementById("result");

btn.addEventListener("click",()=> {
    const text=textInput.value;
    const input=Input.value;
    let counts1={};
    let counts2={};
    if(text.length!==input.length) {
          textInput.value="";
        Input.value="";

        return;
    };
    for(let i=0;i<text.length;i++) {
        const char=text[i];
        if(!counts1[char]) {
            counts1[char]=1
        }else{
            counts1[char]++
        };

    };
    for(let i=0;i<input.length;i++) {
        const char=input[i];
        if(!counts2[char]){
            counts2[char]=1;
        }else{
            counts2[char]++;
        };
    };
    for(const char in counts1){
        if(counts1[char]!==counts2[char]){
            result.textContent="不一致";
            return;
        };
    };
    result.textContent="すべて一致";
});