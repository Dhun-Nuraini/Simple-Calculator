const outputscreen = document.getElementById("outputscreen")

function appendToDisplay(input){
    outputscreen.value += input;
}

function clearDisplay(){
    outputscreen.value = "";
}

function del(){
    outputscreen.value = outputscreen.value.slice(0, -1)
}

function calculate(){
    try{
        outputscreen.value = eval(outputscreen.value);
    }
    catch(error){
        alert("Math Error");
        outputscreen.value = "";
    }
}