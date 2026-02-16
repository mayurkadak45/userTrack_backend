const { getConnection } = require("../util/dbconfig");

async function findByUsername(username) {
  const conn = getConnection();

  
  const [rows] = await conn.execute(
    "SELECT * FROM users WHERE username = ?",
    [username]
  );
  return rows;
}

async function createUser(username, password) {
  const conn = getConnection();

  await conn.execute(
    "INSERT INTO users (username, password) VALUES (?, ?)",
    [username, password]
  );
}

module.exports = {
  findByUsername,
  createUser
};
