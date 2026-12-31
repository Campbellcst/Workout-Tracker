const express = require("express");
const app = express();
const cors = require("cors")
const session = require("express-session")

const exercisesRouter = require("./routers/exercisesRouter")
const entriesRouter = require("./routers/entriesRouter")
const userRouter = require("./routers/userRouter")

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(express.json());

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,

    cookie: {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        maxAge: 1000 * 60 * 60 * 24
    }
}));

app.use("/exercises", exercisesRouter);
app.use("/entries", entriesRouter);
app.use("/login", userRouter);

app.get("/", (req, res) => {
  res.send("Server is running!");
});

app.listen(3000, () => {
    console.log("Server running on port 3000")
});
 