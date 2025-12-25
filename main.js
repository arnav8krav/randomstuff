const myName = "Arnav";
const index = Math.floor(Math.random()*myName.length)

console.log(`${myName[index]}`)


function darkFunction(){
    document.body.style.backgroundColor = "black";
}

function whiteFunction(){
    document.body.style.backgroundColor = "white";
}

function wisconsin(){
    console.alert("nice!")
}

function checkAnswer() {
  const selected = document.querySelector('input[name="q1"]:checked');


  if (selected.value === "c") {
    alert("Correct!");
  } else {
    alert("Incorrect.");
  }
}
