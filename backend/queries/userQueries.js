const pool = require("../pool.js");

async function addUserQuery(username, user_password) {
  const { rows } = await pool.query(
    'INSERT INTO users (username, user_password) VALUES ($1, $2) RETURNING *',
    [username, user_password],
  );
  return rows;
}

async function getUsersQuery() {
  const { rows } = await pool.query(
    'SELECT username FROM users'
  );
  return rows;
}

async function getUserQuery(username, user_password) {
  const { rows } = await pool.query(
    'SELECT * FROM users WHERE username=$1 AND user_password=$2',
    [username, user_password],
  );
  return rows;
}

async function getUserByUsername(username) {
  const { rows } = await pool.query(
    'SELECT * FROM users WHERE username=$1',
    [username],
  );
  return rows[0];
}

module.exports = {
  addUserQuery,
  getUsersQuery,
  getUserQuery,
  getUserByUsername
};
