function append(value){
    document.getElementById("screen").value += value;
}

function clearScreen(){
    document.getElementById("screen").value = "";
}

function deleteChar(){
    let current = document.getElementById("screen").value;
    document.getElementById("screen").value = current.slice(0, -1);
}

function calculate(){
    try{
        document.getElementById("screen").value =
        eval(document.getElementById("screen").value);
    }catch{
        document.getElementById("screen").value = "Error";
    }
}