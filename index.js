const express = require("express");
const app = express();
const cors = require("cors");
const port = process.env.PORT || 8000;

// middleWare
app.use(cors());

//need to get data in server

app.use(express.json());

app.get("/", (req, res) => {
  res.send("hello from users world@!!!");
});

app.get("/products", (req, res) => {
  res.send("hello from products");
});

const users = [
  { id: 1, name: "john doe", email: "john@doe.com" },
  { id: 2, name: "john doe", email: "john@doe.com" },
  { id: 3, name: "john doe", email: "john@doe.com" },
  { id: 4, name: "john doe", email: "john@doe.com" },
];
app.get("/users", (req, res) => {
  res.send(users);
});

//! 1st time
// app.post("/users", (req, res) => {
//   console.log("post method is working");
//   res.send("post method is working");
// });

app.post("/users", (req, res) => {
  console.log("data :", req.body);

  const newUser = req.body;
  newUser.id = users.length++;
  users.push(newUser);

  res.send({ success: true, message: "post method is working", data: newUser });
});

app.listen(port, () => {
  console.log(`server is running on port : ${port}`);
});
