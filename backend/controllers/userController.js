const db = require("../queries/userQueries.js");
const bcrypt = require("bcryptjs");

async function login(req, res) {
  try {
    const { username, user_password } = req.body;

    const user = await db.getUserByUsername(username);
    if (!user) {
      return res.status(401).json({
        message: "Invalid username or password",
      });
    }

    const validPassword = await bcrypt.compare(
      user_password,
      user.user_password,
    );

    if (!validPassword) {
      return res.status(401).json({
        message: "Invalid username or password",
      });
    }

    // Create session
    req.session.userId = user.id;
    res.json({
      message: "Login successful",
    });

  } catch (err) {
    console.error(err);
  }
}

async function logout(req, res) {
  if (!req.session.userId) {
    console.log("You must be logged in to log out")
    return res.status(401).json({
        message: "You must be logged in to log out",
      });
  }
  
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({
        message: "Could not log out",
      });
    }

    res.clearCookie("connect.sid");

    res.json({
      message: "Logged out successfully",
    });
  });
}

async function getUsers(req, res) {
  try {
    const response = await db.getUsersQuery();
    res.json(response);
  } catch (err) {
    console.error(err);
  }
}

async function getUser(req, res) {
  const { username, user_password } = req.body;

  try {
    const response = await db.getUserQuery(username, user_password);
    res.json(response);
  } catch (err) {
    console.error(err);
  }
}

async function addUser(req, res) {
  try {
    const { username, user_password } = req.body;
    const hashedPassword = await bcrypt.hash(user_password, 10);
    const response = await db.addUserQuery(username, hashedPassword);
    res.json(response);
  } catch (err) {
    console.error(err);
  }
}

async function getAuthStatus(req, res) {  
  if (!req.session.userId) {
        return res.json({
            isLoggedIn: false
        });
    }

    res.json({
        isLoggedIn: true,
        userId: req.session.userId
    });
}

module.exports = {
  login,
  logout,
  getUsers,
  getUser,
  addUser,
  getAuthStatus,
};

//LOOK IN LAST CHAT TO SEE HOW TO SET UP AUTHENTICATION WITH SESSIONS
