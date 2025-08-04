import * as mathFunc from "/scripts/mathFunctions.js";
import * as magicNumbers from "/scripts/nums.js";

const goodBtn = document.querySelector(".good"),
  badBtn = document.querySelector(".bad");

const addChat = async (msg, tone) => {
  const mainChat = document.getElementById("main-chat");

  goodBtn.disabled = badBtn.disabled = true;

  let adder = document.createElement("div");
  adder.innerText = msg;
  adder.classList.add("chat", "user");
  mainChat.append(adder);
  mainChat.scrollTop = mainChat.scrollHeight;

  await new Promise((wait) => setTimeout(wait, magicNumbers.waitTime));

  adder = document.createElement("div");
  adder.innerText = "Thinking";
  adder.classList.add("chat", "bot");
  mainChat.append(adder);

  await new Promise((wait) => setTimeout(wait, magicNumbers.waitTime));

  adder.innerText = await getRandomResponse(tone + "-responses");

  goodBtn.disabled = badBtn.disabled = false;
};

/*
    <div class="chat user">
           
        </div>
*/
const getRandomResponse = async (tone) => {
  let responses = undefined;
  try {
    responses = await fetch("./scripts/index.json");
    responses = await responses.json();
  } catch (e) {
    console.log("Couldn't fetch responses!");
    return;
  }
  if (responses === undefined) {
    console.log("Couldn't get tone's responses!");
    return;
  }
  return responses[tone][mathFunc.getRandomNum(0, responses[tone].length - 1)];
};

goodBtn.addEventListener("click", async () => {
  addChat(await getRandomResponse(goodBtn.dataset.ano), goodBtn.dataset.ano);
});
badBtn.addEventListener("click", async () => {
  addChat(await getRandomResponse(badBtn.dataset.ano), badBtn.dataset.ano);
});
