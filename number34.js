const textInput=document.getElementById("textInput");
const btn=document.getElementById("btn");
const result=document.getElementById("result");

btn.addEventListener("click",()=> {
    const text=textInput.value.split(",").map(Number);
    let dp=new Array(text.length).fill(1);

    for(let i=1;i<text.length;i++) {
        for(let j=0;j<i;j++) {
            if(text[j]<text[i]) {
                const count=dp[j]+1;

                if(count>dp[i]) {
                    dp[i]=count;
                };
            };
        };
    };
    result.textContent= Math.max(...dp);
});