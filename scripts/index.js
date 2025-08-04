import * as mathFunc from "/scripts/mathFunctions.js";

const addChat = (msg, who) => {
  const mainChat = document.getElementById("main-chat");
  if (who === "user") {
    let adder = document.createElement("div");
    adder.innerText = msg;
    adder.classList.add("chat", "user");
    mainChat.append(adder);
  }
  mainChat.scrollTop = mainChat.scrollHeight;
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

const goodBtn = document.querySelector(".good"),
  badBtn = document.querySelector(".bad");

goodBtn.addEventListener("click", async () => {
  addChat(await getRandomResponse(goodBtn.classList.item(0)), "user");
});
badBtn.addEventListener("click", async () => {
  addChat(await getRandomResponse(badBtn.classList.item(0)), "user");
});
