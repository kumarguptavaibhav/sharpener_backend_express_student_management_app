const express = require("express");
const db = require("./utils/sqlConnection");
const port = 3000;
const app = express();
const studentRoute = require("./routes/user.routes");

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello from server");
});

app.use("/students", studentRoute);

app.listen(port, () => {
  console.log(`Server is running on ${port}`);
});
