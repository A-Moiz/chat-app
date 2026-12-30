const backendUrl =
  "https://h2ow54eys4qhy0xaisopnvwr.trainees.hosting.cyf.academy/messages";

const userName = document.getElementById("name");
const userMessage = document.getElementById("message");
const newMessage = document.getElementById("message");
const newUserName = document.getElementById("name");
const infoMessage = document.getElementById("info-message");
const addMessageForm = document.getElementById("add-message-form");

async function getMessages() {
  let data;
  try {
    const response = await fetch(backendUrl);
    data = await response.json();
    return data;
  } catch {
    console.log("Error");
  }
}

async function displayMessages() {
  const data = await getMessages();
  if (!data) {
    infoMessage.textContent =
      "Error fetching and displaying messages. Please try again later.";
    messageField.hidden = true;
    return;
  } else if (data.length < 1) {
    infoMessage.textContent = "No message to display.";
    messageField.hidden = true;
    return;
  }

  const messageField = document.querySelector(".message-field");
  messageField.querySelectorAll(".user-message").forEach((el) => el.remove());
  createMessage(messageField, data);
}

function createMessage(messageField, data) {
  for (const message of data) {
    const messageTemplate = document
      .getElementById("message-template")
      .content.cloneNode(true);
    const name = messageTemplate.querySelector("h4");
    const text = messageTemplate.querySelector("p");

    name.textContent = `${message.name}`;
    text.textContent = `${message.text}`;
    messageField.append(messageTemplate);
  }
}

async function addMessage(event) {
  event.preventDefault();
  const name = newUserName.value.trim();
  const text = newMessage.value.trim();

  if (name === "" || text === "") {
    infoMessage.textContent = "Please enter your name and message.";
    return;
  }

  try {
    const response = await fetch(backendUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: name,
        text: text,
      }),
    });
    const responseText = await response.text();
    if (response.ok) {
      addMessageForm.reset();
      await displayMessages();
    } else {
      infoMessage.textContent = `Could not add message: ${responseText}`;
    }
  } catch {
    infoMessage.textContent =
      "Could not reach the server. Please try again later.";
    messageField.hidden = true;
  }
}

displayMessages();
addMessageForm.addEventListener("submit", addMessage);
