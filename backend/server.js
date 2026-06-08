const express = require("express");
const cors = require("cors");

require("./db");

const studentRoutes = require("./routes/students");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/students", studentRoutes);

app.listen(5000, () => {
  console.log("Server Running On Port 5000");
});