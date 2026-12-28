const backendUrl = "http://127.0.0.1:3000/messages";

const userName = document.getElementById("name");
const userMessage = document.getElementById("message");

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
  if (!data) return;

  const messageField = document.querySelector(".message-field");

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

displayMessages();
