const textInput=document.getElementById("textInput");
const btn=document.getElementById("btn");
const result=document.getElementById("result");

btn.addEventListener("click",()=> {
    const n=textInput.value.split(",").map(Number);

    let dp=[];
    dp[0]=0;
    dp[1]=0;
    for(let i=2;i<=n.length;i++) {
        const one=dp[i-1]+n[i-1];
        const two=dp[i-2]+n[i-2];

        if(one<two) {
            dp[i]=one;
        }else {
            dp[i]=two;
        };

    };
    result.textContent=dp[n.length];
});