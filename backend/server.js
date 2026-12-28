import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
const port = 3000;

const messages = [
  {
    name: "Abdul Moiz",
    text: "Assalamualaikum warahmatullahi wabarakatuh",
  },
  {
    name: "Monkey D Luffy",
    text: "Waalaikumsalam warahmatullahi wabarakatuh",
  },
  { name: "Monkey D Luffy", text: "Be my Nakama!!!" },
];

function getMessages() {
  return messages;
}

app.get("/messages", (req, res) => {
  const messageList = getMessages();
  res.send(messageList);
});

app.listen(port, () => {
  console.error(`Chat server listening on port ${port}`);
});
