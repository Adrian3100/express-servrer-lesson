// server.js
import express from "express";

const app = express();
const PORT = 3000;

// Middleware: parse JSON request bodies (optional but nice)
app.use(express.json());

// Basic route - GET /
app.get("/", (req, res) => {
  res.send("Hello from your first Express server! :wave:");
});

// Example route - GET /about
app.get("/about", (req, res) => {
  res.send("This is the about page of my Express server.");
});

// Start the server
app.listen(PORT, () => {
  console.log(`:white_check_mark: Server is running at http://localhost:${PORT}`);
});