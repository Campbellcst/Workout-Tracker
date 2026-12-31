const db = require("../queries/userQueries.js");

async function login(req, res) {
  const { username, user_password } = req.body;

  const user = await db.getUserByUsername(username);
  if (!user) {
    return res.status(401).json({
      message: "Invalid username or password",
    });
  }

  // Compare submitted password with stored hash
  // const validPassword = await bcrypt.compare(
  //     password,
  //     user.user_password
  // );
  
  const validPassword = user.user_password === user_password;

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
}

async function logout(req, res) {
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
    console.log(err);
  }
}

async function getUser(req, res) {
  const { username, user_password } = req.body;

  try {
    const response = await db.getUserQuery(username, user_password);
    res.json(response);
  } catch (err) {
    console.log(err);
  }
}

async function addUser(req, res) {
  const { username, user_password } = req.body;

  try {
    const response = await db.addUserQuery(username, user_password);
    res.json(response);
  } catch (err) {
    console.log(err);
  }
}

module.exports = {
  login,
  logout,
  getUsers,
  getUser,
  addUser,
};

//LOOK IN LAST CHAT TO SEE HOW TO SET UP AUTHENTICATION WITH SESSIONS
