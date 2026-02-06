let curr='';
let currOperator='';
let prev='';

function appendNumber(num){
    curr+=num;
    console.log(curr);
    document.getElementById("input").value=`${prev} ${currOperator} ${curr}`;

}
function appendOperation(op){
    if(curr==='') return;
    if(prev!==''){
        calculate();
    }
    currOperator=op;
    console.log(currOperator);
    prev=curr;
    curr='';
    document.getElementById("input").value=`${prev} ${currOperator}`;
}
function calculate(){
    if(prev==='' || curr==='') return ;
    let res;
    let prevIn=parseFloat(prev);
    let current=parseFloat(curr);
    switch(currOperator){
        case '+':
            res=prevIn+current;
             console.log(res);
            break;
        case '*':
            res=prevIn*current;
             console.log(res);
            break;
        case '-':
            res=prevIn-current;
             console.log(res);
            break;
        case '/':
            if(current===0){
                alert("cannot divide by zero");
                return ;
            }
            res=prevIn/current;
             console.log(res);
            break;
        default: return ;
       // console.log(res);
    }
    curr=res.toString();
    currOperator='';
    prev='';
    document.getElementById("input").value=curr;
}
function clearDisplay(){
    curr='';
    prev='';
    currOperator='';
    document.getElementById("input").value='';
    console.log("cleared the display");
}