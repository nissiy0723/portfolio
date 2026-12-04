const textInput=document.getElementById("textInput");
const btn=document.getElementById("btn");
const result=document.getElementById("result");

btn.addEventListener("click",()=> {
    const input=textInput.value
    let counts={};
    let output=[];

   let streak = 0;
 if (input.length === 0) {
        result.textContent = "文字を入力してください";
        return;
    };
    
for (let i = 0; i < input.length; i++) {
    const char = input[i];

    if (input[i] === input[i-1]) {
        streak++;
    } else {
        streak = 1;
    }

    if (!counts[char] || streak > counts[char]) {
        counts[char] = streak;
    }
};
    let max=0;
    let winner=[];
    for(const char in counts){
        if(max<counts[char]){
            max=counts[char];
            winner=[char];
        }else if(max===counts[char]) {
            winner.push(char);
        };
    };
    result.textContent="一番連続した文字は"+winner.join(",")+"で"+max+"回連続しました";

});  