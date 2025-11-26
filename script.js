const questionEl = document.getElementById("question");
const img1 = document.getElementById("img-1");
const img2 = document.getElementById("img-2");
const symbol1 = document.getElementById("symbol-1");
const symbol2 = document.getElementById("symbol-2");

// Questions
const Questions = [
  {
    question: "Where is Tree",
    images: [
      "https://i.postimg.cc/5yxndvc9/sky1.jpg",
      "https://i.postimg.cc/XqVQSFMw/sky2.jpg"
    ],
    answer: 1
  },
  {
    question: "Where is Honey",
    images: [
      "https://i.postimg.cc/Qtg0ymyz/honey1.jpg",
      "https://i.postimg.cc/mkb8fMxP/honey2.jpg"
    ],
    answer: 0
  },
  // finall guestion must both will be wrong
  {
    question: "Where is Moon",
    images: [
      "https://i.postimg.cc/gjYNFR9J/moon1.jpg",
      "https://i.postimg.cc/J01PVJwh/moon2.jpg"
    ],
    answer: 1
  }
];

let current = 0;

function loadQuestion() {
  const q = Questions[current];
  questionEl.textContent = q.question;
  img1.src = q.images[0];
  img2.src = q.images[1];

  img1.style.display = "";
  img2.style.display = "";
  symbol1.style.display = "";
  symbol2.style.display = "";

  // resetting borders
  img1.classList.remove("border-green-500", "border-red-500", "pulse-red");
  img1.classList.add("border-transparent");
  img2.classList.remove("border-green-500", "border-red-500", "pulse-red");
  img2.classList.add("border-transparent");

  // reseting symbols
  symbol1.textContent = "";
  symbol2.textContent = "";

  // clicks should work now
  img1.style.pointerEvents = "auto";
  img2.style.pointerEvents = "auto";
}

function handleAnswer(selected) {
  const correct = Questions[current].answer;

  // stop clicking
  img1.style.pointerEvents = "none";
  img2.style.pointerEvents = "none";

  img1.classList.remove(
    "border-transparent",
    "border-green-500",
    "border-red-500",
    "pulse-red"
  );
  img2.classList.remove(
    "border-transparent",
    "border-green-500",
    "border-red-500",
    "pulse-red"
  );

  // clear symbols
  symbol1.textContent = "";
  symbol2.textContent = "";

  // finaly westion special effect
  if (current === 2) {
    // show both wrong
    img1.classList.add("border-red-500", "pulse-red");
    img2.classList.add("border-red-500", "pulse-red");
    symbol1.textContent = "❌";
    symbol2.textContent = "❌";
    document.getElementById("final-msg").style.display = "block";
    const videoEl = document.getElementById("result-video");
    videoEl.play();

    // after 3 seconds hiding panel and show video
    setTimeout(() => {
      document.getElementById("center-panel").style.display = "none";
      videoEl.style.display = "block";
      videoEl.addEventListener("ended", () => {
        videoEl.style.display = none;
      });
    }, 4300);
    return;
  }
  if (selected === correct) {
    // correct
    (correct === 0 ? img1 : img2).classList.add("border-green-500");
    (correct === 0 ? symbol1 : symbol2).textContent = "✔️";

    // make other red
    (correct === 0 ? img2 : img1).classList.add("border-red-500");
    (correct === 0 ? symbol2 : symbol1).textContent = "❌";
  } else {
    // wrong
    (selected === 0 ? img1 : img2).classList.add("border-red-500");
    (selected === 0 ? symbol1 : symbol2).textContent = "❌";

    (correct === 0 ? img1 : img2).classList.add("border-green-500");
    (correct === 0 ? symbol1 : symbol2).textContent = "✔️";
  }

  // show next question later 2s
  setTimeout(() => {
    current++;
    if (current < Questions.length) {
      loadQuestion();
    } else {
      img1.src = "";
      img2.src = "";
      symbol1.textContent = "";
      symbol2.textContent = "";
    }
  }, 1500);
}

img1.addEventListener("click", () => handleAnswer(0));
img2.addEventListener("click", () => handleAnswer(1));

// start
loadQuestion();
