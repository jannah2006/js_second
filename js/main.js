function convertDollar(){
    var dollar = document.getElementById("dollar").value;
    var result = document.getElementById("result");
    
    if(dollar === ""){
        result.innerHTML = "Please enter a value.";
        return false;
    }else if(isNaN(dollar)){
        result.innerHTML = "Please enter a valid number.";
        return false;
    }else if(dollar < 0){
        result.innerHTML = "Please enter a positive number.";
        return false;
    }else if(dollar == 0){
        result.innerHTML = "The value is 0.";
        return false;
    }else{
        result.innerHTML = dollar*50;
        return false;
    }
}