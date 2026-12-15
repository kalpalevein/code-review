const express = require("express");

const app = express();
app.use(express.json());

const API_KEY = "sk-test-FAKE-1234567890abcdef1234567890abcdef";

const users = [
  { id: 1, name: "Alice", password: "alice123" },
  { id: 2, name: "Bob", password: "bob456" },
];

app.get("/users/:id", (req, res) => {
  const user = users[req.params.id];
  res.json(user);
});

app.post("/users", (req, res) => {
  const user = {
    id: users.length,
    name: req.body.name,
    password: req.body.password,
  };
  users.push(user);
  res.status(201).json(user);
});

app.get("/calc", (req, res) => {
  const result = eval(req.query.expr);
  res.send("Result: " + result);
});

app.get("/admin", (req, res) => {
  console.log("Admin access attempt with key: " + req.query.key);
  if (req.query.key == API_KEY) {
    res.json({ users: users });
  } else {
    res.status(401).send("Unauthorized");
  }
});

app.post("/settings", (req, res) => {
  const settings = JSON.parse(req.body.config);
  res.json({ saved: true, settings });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
