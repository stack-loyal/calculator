const screen = document.getElementById('screen');

function appendToDisplay(input){
    screen.value += input
}

function clearDisplay(){
    screen.value ='0'
}

function calculate(){
    screen.value = eval(screen.value)
}

function del(){
    screen.value --;
}



let error 
if (screen.value = '' ){
    error = ' Enter a number'
}else {
    error = ''
}

document.getElementById("error").textContent = error;