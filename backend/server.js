import express, { text } from "express";
import cors from "cors";

const app = express();
app.use(cors());
const port = 3000;

const messages = [
  {
    name: "Abdul D Moiz",
    text: "Assalamualaikum warahmatullahi wabarakatuh",
  },
  {
    name: "Monkey D Luffy",
    text: "Waalaikumsalam warahmatullahi wabarakatuh",
  },
  { name: "Monkey D Luffy", text: "Be my Nakama!!!" },
  { name: "Abdul D Moiz", text: "Alhamdulillah" },
];

function getMessages() {
  return messages;
}

app.get("/messages", (req, res) => {
  const messageList = getMessages();
  res.send(messageList);
});

app.post("/messages", (req, res) => {
  const bodyBytes = [];
  req.on("data", (chunk) => bodyBytes.push(...chunk));
  req.on("end", () => {
    const bodyString = String.fromCharCode(...bodyBytes);
    let body;
    try {
      body = JSON.parse(bodyString);
    } catch (error) {
      console.error(`Failed to parse body ${bodyString} as JSON: ${error}`);
      res.status(400).send("Expected body to be JSON.");
      return;
    }
    if (typeof body != "object" || !("name" in body) || !("text" in body)) {
      console.error(
        `Failed to extract name and text from post body: ${bodyString}`,
      );
      res
        .status(400)
        .send(
          "Expected body to be a JSON object containing keys name and text.",
        );
      return;
    }
    if (
      typeof body.name != "string" ||
      typeof body.text != "string" ||
      body.name.trim() === "" ||
      body.text.trim() === ""
    ) {
      console.error(`Empty name or text in post body: ${bodyString}`);
      res.status(400).send("Name and text must both be non-empty text.");
      return;
    }
    messages.push({
      name: body.name.trim(),
      text: body.text.trim(),
    });
    res.send("ok");
  });
});

app.listen(port, () => {
  console.error(`Chat server listening on port ${port}`);
});
