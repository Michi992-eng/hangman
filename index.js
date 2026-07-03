const hangmanContainer = document.getElementById("hangman-container");
const randomWord = document.getElementById("random-word");
const alphabetContainer = document.getElementById("alphabet");
const failed = document.getElementById("failed");
const images = document.getElementById('images')
// const lost = document.getElementById('lost');
const restartButton = document.getElementById('restart-button')
let failedCount = 0;
 
function failImage() {
  if(failedCount === 0){
    images.src = 'images/0.jpg';
  } else if (failedCount === 1){
    images.src = 'images/1.jpg';
  } else if(failedCount === 2){
    images.src = 'images/2.jpg';
  } else if (failedCount === 3){
    images.src = 'images/3.jpg';
  } else if(failedCount === 4){
    images.src = 'images/4.jpg';
  } else if (failedCount === 5){
    images.src = 'images/5.jpg';
  } else if(failedCount === 6){
    images.src = 'images/6.jpg';
  } else{
    images.src = 'images/7.jpg';
  }
}
//  function reset (){
//   failedCount = 0
//   failed.innerHTML = failedCount
//   failImage()
//   let guessWord = [];
//   randomNumber = Math.floor(Math.random() * randomWords.length);
//   word = randomWords[randomNumber];
//   randomWord.innerHTML = word;
  
//  }

const alphabet = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
];

const randomWords = ["alim", "berry", "banana"];
let guessWord = [];
const randomNumber = Math.floor(Math.random() * randomWords.length);
const word = randomWords[randomNumber];
randomWord.innerHTML = word;

let display = "";
for (let i = 0; i < word.length; i++) {
  display = display + " _";
}
randomWord.innerHTML = display;

for (let i = 0; i < alphabet.length; i++) {
  const button = document.createElement("button");
  const letter = alphabet[i];

  button.innerHTML = letter;

  button.addEventListener("click", function () {
    button.disabled = true
    const clickedletters = alphabet[i].toLowerCase();
    guessWord.push(clickedletters);
    // if(!word.includes())
    if (!word.includes(clickedletters)) {
      failedCount++;
      failed.innerHTML = "fail:" + failedCount;
      failImage()
    }
    if(failedCount === 7){
      // lost.innerHTML = 'you lost'
      alert('you lost')
    }
    
    let currentdisplay = "";
    for (let j = 0; j < word.length; j++) {
      if (guessWord.includes(word[j])) {
        currentdisplay = currentdisplay + word[j]
      } else {
        currentdisplay = currentdisplay + " _";
        randomWord.innerHTML = currentdisplay;
      }
    }

    if(!currentdisplay.includes('_')){
          alert('you won')
          images.src = "images/0.jpg"
          randomNumber = Math.floor(Math.random() * randomWords.length);
          // alert('you won')
    }

    randomWord.innerHTML = currentdisplay;
  });
  alphabetContainer.appendChild(button);
}

restartButton.addEventListener('click', function(){
    window.location.reload();
})