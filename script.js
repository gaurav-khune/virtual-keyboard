const container = document.querySelector(".container");
const display = document.querySelector("#display");

let capsLock = false;
let shift = false;

container.addEventListener("click", function(event){

  const key = event.target;

  if(key.classList.contains("letter")){

    let letter = key.textContent;

    if(capsLock || shift){
      display.value += letter.toUpperCase();
    }else{
      display.value += letter.toLowerCase();
    }

    shift = false;
  }

  else if(key.classList.contains("number")){

    if(shift){
      const special = {
        "1":"!",
        "2":"@",
        "3":"#",
        "4":"$",
        "5":"%",
        "6":"^",
        "7":"&",
        "8":"*",
        "9":"(",
        "0":")"
      };

      display.value += special[key.textContent];
      shift = false;
    }else{
      display.value += key.textContent;
    }
  }

  else if(key.classList.contains("caps")){
    capsLock = !capsLock;
  }

  else if(key.classList.contains("shift")){
    shift = true;
  }

  else if(key.classList.contains("backspace")){
    display.value = display.value.slice(0,-1);
  }

  else if(key.classList.contains("space")){
    display.value += " ";
  }

  else if(key.classList.contains("tab")){
    display.value += "    ";
  }

  else if(key.classList.contains("clear")){
    display.value = "";
  }

});