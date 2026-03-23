const bcrypt = require("bcrypt");
const pool = require("../database");

async function register(req, res) {
  const { email, password } = req.body;

  const hash = await bcrypt.hash(password, 10);

  await pool.query("INSERT INTO users(email,password) VALUES($1,$2)", [
    email,
    hash,
  ]);

  res.send("usuario criado");
}

module.exports = { register };
