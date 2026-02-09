const express = require("express");
const database = require("../Database/dbConnect");
const jwt = require("jsonwebtoken");
const jwtVerify = require("../Helpers/jwtVerify");

const admin = express.Router();

// admin login
admin.post("/login", (req, res) => {
  const username = req.body.username;
  const password = req.body.password;

  try {
    const checkUser = `SELECT * FROM admin WHERE username='${username}'`;
    database.query(checkUser, (error, results) => {
      if (error) {
        res.json({
          success: false,
          message: "DB Error",
          error,
        });
      } else {
        if (results.length === 0) {
          res.json({
            success: false,
            message: "User Is Not Registered!",
          });
        } else {
          const dbPassoword = results[0].password;
          if (dbPassoword === password) {
            const userInfo = {
              name: results[0].full_name,
              email: results[0].username,
              status: results[0].status_at,
            };
            const token = jwt.sign(userInfo, process.env.JWT_SECKEY, {
              expiresIn: "1h",
            });
            res.json({
              success: true,
              message: "Login Success",
              token,
            });
          } else {
            res.json({
              success: false,
              message: "Incorrect Password, Try Again!",
            });
          }
        }
      }
    });
  } catch (error) {
    res.json({
      success: false,
      message: "Server Error",
      error,
    });
  }
});

admin.get("/auth-check", jwtVerify, (req, res) => {
  res.json({
    status: true,
    message: "Login Success",
  });
});

module.exports = admin;
