let firstnumber="";
let secondnumber="";
let operator="";

function append(number){
    if(operator===""){
        firstnumber+=number;
        document.getElementById('res').value=firstnumber;
    }
    else{
        secondnumber+=number;
        document.getElementById('res').value=firstnumber+operator+secondnumber;
    }
}
function operate(op){
    operator=op;
    document.getElementById('res').value=firstnumber+operator
}

function calculate(){
    let result;
    switch(operator){
        case '+':
            result=parseInt(firstnumber)+parseInt(secondnumber);
            break;
            case '-':
            result=parseInt(firstnumber)-parseInt(secondnumber);
            break;
            case '*':
            result=parseInt(firstnumber)*parseInt(secondnumber);
            break;
            case '/':
            result=parseInt(firstnumber)/parseInt(secondnumber);
            break;
            
    }
document.getElementById('res').value=result;
}
function clearresult(){
    firstnumber="";
    secondnumber="";
    operator="";
    document.getElementById('res').value="";
}