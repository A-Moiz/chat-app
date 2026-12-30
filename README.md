# Chat App

A simple chat room where multiple users can send and read messages.

## Features

- See messages sent by any user
- Send a message with your name

## Running the app

1. Go into the backend folder and install the dependencies:

   ```bash
   cd backend
   npm install
   ```

2. Start the server:

   ```bash
   node server.js
   ```

3. Open the frontend `index.html` in your browser.

The server runs at `http://127.0.0.1:3000`.

## API

| Method | Path        | Description                                  |
| ------ | ----------- | -------------------------------------------- |
| GET    | `/messages` | Returns all messages                         |
| POST   | `/messages` | Adds a message: `{ "name": "", "text": "" }` |

## Note

Messages are stored in memory, so new ones are lost when the server restarts.
