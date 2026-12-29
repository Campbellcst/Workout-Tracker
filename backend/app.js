const express = require("express");
const app = express();
const cors = require("cors")

const exercisesRouter = require("./routers/exercisesRouter")
const entriesRouter = require("./routers/entriesRouter")
const userRouter = require("./routers/userRouter")

app.use(cors())
app.use(express.json());

app.use("/exercises", exercisesRouter);
app.use("/entries", entriesRouter);
app.use("/login", userRouter);

app.get("/", (req, res) => {
  res.send("Server is running!");
});

app.listen(3000, () => {
    console.log("Server running on port 3000")
});
 