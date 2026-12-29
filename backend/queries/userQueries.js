const pool = require("../pool.js");

async function addUserQuery(username, user_password) {
  const { row } = await pool.query(
    "INSERT INTO users (username, user_password) VALUES ($1, $2) RETURNING *",
    [username, user_password],
  );
  return row;
}

module.exports = {
  addUserQuery
};
