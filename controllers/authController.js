let { pool } = require("../db.js");
let bcrypt = require("bcrypt");
let jwt = require("jsonwebtoken");
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    let dbUser = await pool.query(
      `SELECT email,password FROM users WHERE email=?`,
      [email],
    );
    dbUser = dbUser[0];
    if (dbUser.length == 0) throw new Error("no user exists");
    let exUser = dbUser[0];
    const same = await bcrypt.compare(password, exUser.password);
    if (!same) throw new Error("Wrong Password");
    const token = jwt.sign({ email: exUser.email }, "thisisasupersecretkey", {
      expiresIn: "60m",
    });
    return res
      .status(500)
      .json({ msg: "Successfully Logged In", token: token });
  } catch (error) {
    next(error);
  }
};
const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const emailResult = await pool.query(
      `SELECT email FROM users WHERE email=?`,
      [email],
    );
    const existingEmail = emailResult[0][0]?.email;
    if (existingEmail) throw new Error("Email Already Exists");

    const hash_password = await bcrypt.hash(password, 10);
    const result = await pool.query(
      `INSERT INTO users (name, email, password) VALUES (?,?,?)`,
      [name, email, hash_password],
    );

    return res
      .status(200)
      .json({ result: result, msg: "successfully Registered" });
  } catch (error) {
    next(error);
  }
};

const get_login = async (req, res, next) => {
  try {
    res.status(200).json({ result: "Login is working" });
  } catch (error) {
    next(error);
  }
};

const get_register = async (req, res, next) => {
  try {
    res.status(200).json({ result: "Registration is working" });
  } catch (error) {
    next(error);
  }
};
module.exports = { login, register, get_login, get_register };
