const express = require("express");
const app = express();

const router = require("./router")

app.use(express.json());

app.use("/exercises", router);

app.get("/", (req, res) => {
  res.send("Server is running!");
});

app.listen(3000, () => {
    console.log("Server running on port 3000")
})

//Go through each part of every app and make sure you understand each part
//Then go back and think about how you would redo it all if you didnt have a reference file to look at 
//in notes, explain what each section needs as far as imports and everything  