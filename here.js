const introPage = document.getElementById("introPage");
const mainPage = document.getElementById("mainPage");
const errorPage = document.getElementById("errorPage");
const introTitle = document.getElementById("introTitle");
const roomWord = document.getElementById("roomWord");
const objectField = document.getElementById("objectField");
const noise = document.getElementById("noise");
const errorText = document.getElementById("errorText");
const returnBtn = document.getElementById("returnBtn");

const darkFlood = document.getElementById("darkFlood");
const curseText = document.getElementById("curseText");
const fingerEmoji = document.getElementById("fingerEmoji");

let roomClickCount = 0;
let blackStage = 0;
let blackMode = false;

const objects = [
  { icon: "🪟", name: "WINDOW" },
  { icon: "🧑‍🚀", name: "ASTRONAUT" },
  { icon: "🐈‍⬛", name: "BLACK_CAT" },
  { icon: "📄", name: "PAPER" },
  { icon: "🖊️", name: "PEN" },
  { icon: "🪐", name: "PLANET" },
  { icon: "🕳️", name: "HOLE" },
  { icon: "🪞", name: "MIRROR" },
  { icon: "🧊", name: "ICE" },
  { icon: "🫧", name: "BUBBLE" },
  { icon: "📎", name: "CLIP" },
  { icon: "🌀", name: "SPIRAL" }
];

introTitle.addEventListener("click", () => {
  introTitle.classList.add("exit");
  playNoise();

  setTimeout(() => {
    hideAllPages();
    mainPage.classList.remove("hidden");
    makeRoomWord();
    scatterObjects();
  }, 360);
});

roomWord.addEventListener("click", () => {
  if (blackMode) return;

  roomClickCount += 1;
  darkenRoomWord();

  if (roomClickCount >= 6) {
    startBlackFlood();
  }
});

document.addEventListener("click", () => {
  if (!blackMode) return;

  blackStage += 1;

  if (blackStage === 1) {
    curseText.classList.add("show");
  } else if (blackStage === 2) {
    fingerEmoji.classList.add("show");

    setTimeout(() => {
      resetToIntro();
    }, 3000);
  }
});

returnBtn.addEventListener("click", () => {
  playNoise();

  setTimeout(() => {
    hideAllPages();
    mainPage.classList.remove("hidden");
    scatterObjects();
  }, 180);
});

function hideAllPages() {
  introPage.classList.add("hidden");
  mainPage.classList.add("hidden");
  errorPage.classList.add("hidden");
}

function makeRoomWord() {
  roomWord.innerHTML = "";

  const letters = ["r", "o", "o", "o", "O", "o", "o", "0", "o", "O", "o", "o", "m"];

  let x = 0;
  let y = 0;

  letters.forEach((letter) => {
    const span = document.createElement("span");
    span.className = "room-letter";
    span.innerText = letter;

    x += random(24, 58);
    y += random(2, 18);

    const size = letter === "r" || letter === "m"
      ? random(54, 82)
      : random(42, 120);

    const rotate = random(-18, 18);
    const stretch = random(1.05, 1.55);

    span.style.left = x + "px";
    span.style.top = y + "px";
    span.style.fontSize = size + "px";
    span.style.transform = `rotate(${rotate}deg) scaleX(${stretch})`;
    span.style.animationDelay = random(0, 2) + "s";

    roomWord.appendChild(span);
  });

  roomClickCount = 0;
  darkenRoomWord();
}

function darkenRoomWord() {
  const letters = document.querySelectorAll(".room-letter");
  const brightness = Math.max(0, 255 - roomClickCount * 43);

  letters.forEach((letter) => {
    letter.style.color = `rgb(${brightness}, ${brightness}, ${brightness})`;
    letter.style.textShadow = `0 0 18px rgba(${brightness}, ${brightness}, ${brightness}, 0.25)`;
  });
}

function scatterObjects() {
  objectField.innerHTML = "";

  objects.forEach((object) => {
    const button = document.createElement("button");

    button.className = "emoji-object";
    button.innerText = object.icon;
    button.title = object.name;

    button.style.left = random(6, 88) + "vw";
    button.style.top = random(24, 84) + "vh";
    button.style.fontSize = random(38, 88) + "px";
    button.style.transform = `rotate(${random(-28, 28)}deg)`;

    button.addEventListener("click", (event) => {
      event.stopPropagation();
      goToError(object.name);
    });

    objectField.appendChild(button);
  });
}

function goToError(objectName) {
  playNoise();

  errorText.innerHTML = `
    ${objectName}_PAGE_FAULT_IN_NONPAGED_ROOM<br />
    A hidden object has opened an unfinished memory.<br /><br />
    The detailed page is not connected yet.<br />
    Return to the room and click another fragment.
  `;

  setTimeout(() => {
    hideAllPages();
    errorPage.classList.remove("hidden");
  }, 200);
}

function startBlackFlood() {
  blackMode = true;
  blackStage = 0;

  const rect = roomWord.getBoundingClientRect();
  darkFlood.style.left = rect.left + rect.width / 2 + "px";
  darkFlood.style.top = rect.top + rect.height / 2 + "px";

  darkFlood.classList.add("active");
}

function resetToIntro() {
  blackMode = false;
  blackStage = 0;
  roomClickCount = 0;

  darkFlood.classList.remove("active");
  curseText.classList.remove("show");
  fingerEmoji.classList.remove("show");
  introTitle.classList.remove("exit");

  hideAllPages();
  introPage.classList.remove("hidden");
}

function playNoise() {
  noise.classList.remove("active");
  void noise.offsetWidth;
  noise.classList.add("active");
}

function random(min, max) {
  return Math.random() * (max - min) + min;
}