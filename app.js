let input = document.querySelector("input");
let h1 = document.querySelector("h1");
let wordsHeading = document.getElementById("words");
let lettersHeading = document.getElementById("letters");
let secondsHeading = document.getElementById("seconds");
let speedHeading = document.getElementById("speed");
let sentenceHeading = document.getElementById("example");
let timerId;
let second = 0; // time set to 0 by default
let check = true; 
let sentences = [
  "Linear programming helps maximize profit",
  "It is used to minimize cost in business",
  "Constraints are written as inequalities",
  "The feasible region is drawn on a graph",
  "The optimal solution is found at corner points"
];
let randomSentence = sentences[Math.floor(Math.random()*sentences.length)];
sentenceHeading.innerText = randomSentence

let timer2Id;
input.addEventListener("input",()=>{
   if(check){  // check used to prevent again start of interval
   h1.innerText = "Typing test started";
  timer2Id = setInterval(()=>{
    second++;
    // if(second==10) clearInterval(timer2Id)
    secondsHeading.innerText = `Time:${second}s`;
  },1000)
  resetBtn.style.display = "inline";
      check = false
   }

//    if(timerId) clearTimeout(timerId); // clear timer on every input event

//   timerId = setTimeout(()=>{ //create new timer
//     clearTimeout(timerId); // if time reaached to 5 seconds, clear this timer and disable input
//     input.setAttribute("readonly",true);
//     h1.innerText = "Typing test end";
//     wordsHeading.innerText = `words: ${input.value.trim().split(" ").length}`;
//     lettersHeading.innerText = `letters: ${input.value.length}`;
//     speedHeading.innerText = `WPM: ${(input.value.length)/(5*(second/60))}`;
    // resetBtn.style.display = "inline"
//   },10000)

  if(input.value.trim() == randomSentence){
    clearInterval(timer2Id) // stop timer
    input.setAttribute("readonly",true); 
    h1.innerText = "Time Up!";
    wordsHeading.innerText = `words: ${input.value.trim().split(" ").length}`;
    lettersHeading.innerText = `letters: ${input.value.length}`;
    speedHeading.innerText = `WPM: ${(input.value.length)/(5*(second/60))}`;
  }

});
 

const reset = () => {
    resetBtn.style.display = "none"
h1.innerText = ""
wordsHeading.innerText = ""
lettersHeading.innerText = ""
speedHeading.innerText = ""
secondsHeading.innerText = `Time: 0s`
input.removeAttribute("readonly")
input.value = ""
second = 0;
check = true
timerId = ""
clearInterval(timer2Id);
clearTimeout(timerId);
}