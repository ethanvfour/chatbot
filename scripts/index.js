import * as helperFunc from "/scripts/helperFunctions.js";
import * as magicNumbers from "/scripts/nums.js";

const sumbitBtn = document.getElementById("send");
const chatBox = document.getElementById("user-message");
const addChat = async (msg, tone) => {
  sumbitBtn.disabled = true;
  const mainChat = document.getElementById("main-chat");

  let adder = document.createElement("div");

  adder.classList.add("chat", "user");
  adder.innerHTML = `
  <div class="header">
    <div id="chat-img"><img src="/images/user.png" alt="User's image"/></div>
    <p>User</p>
  </div>
  <div class="message-area">
    <p id="chat-literal"></p>
  </div>
  `;
  mainChat.append(adder);
  mainChat.scrollTop = mainChat.scrollHeight;

  let chat = adder.querySelector("#chat-literal");
  for (const i of msg) {
    chat.textContent += i;
    await helperFunc.waitThisLong(20);
  }

  await helperFunc.waitThisLong(magicNumbers.waitTime);

  adder = document.createElement("div");
  adder.classList.add("chat", "bot");
  adder.innerHTML = `
  <div class="header">
    <div id="chat-img"><img src="/images/bot.png" alt="User's image"/></div>
    <p>ChatBot!</p>
  </div>
  <div class="message-area">
    <p id="chat-literal">Thinking...</p>
  </div>
  `;
  mainChat.append(adder);
  mainChat.scrollTop = mainChat.scrollHeight;

  await helperFunc.waitThisLong(magicNumbers.waitTime);

  let botMsg = await getRandomResponse(tone + "-responses");
  chat = adder.querySelector("#chat-literal");
  chat.innerHTML = "";
  for (const i of botMsg) {
    chat.textContent += i;
    await helperFunc.waitThisLong(20);
  }

  sumbitBtn.disabled = false;
};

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
  return responses[tone][
    helperFunc.getRandomNum(0, responses[tone].length - 1)
  ];
};

sumbitBtn.addEventListener("click", (e) => {
  e.preventDefault();
  let msg = chatBox.value;
  chatBox.value = "";
  let tone = "good";//find tone later
  /*
  tone alrgoithm ting
  */
  addChat(msg, tone);
});

document.querySelector(".fonty").addEventListener("click", () => {
  location.reload();
});
