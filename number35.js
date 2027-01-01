const weightInput=document.getElementById("weightInput");
const valueInput=document.getElementById("valueInput");
const totalInput=document.getElementById("totalInput");
const btn=document.getElementById("btn");
const result=document.getElementById("result");

btn.addEventListener("click",()=> {
    const weight=weightInput.value.split(",").map(Number);
    const value=valueInput.value.split(",").map(Number);
    const total=Number(totalInput.value);
    
    let dp=Array.from(
        {length: weight.length+1},
        ()=>new Array(total+1).fill(0)
    );
    for(let i=1;i<=weight.length;i++) {
        for(let j=1;j<=total;j++) {

            const w=weight[i-1];
            const v=value[i-1];
            const skip = dp[i-1][j];

    if(j >= w) {
    const take = dp[i-1][j-w] + v;
    dp[i][j] = Math.max(take, skip);
    } else {
    dp[i][j] = skip;
    }
}
    }
    result.textContent=dp[weight.length][total];
});