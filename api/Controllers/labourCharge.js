const express = require("express");
const database = require("../Database/dbConnect");
const jwt = require("jsonwebtoken");
const jwtVerify = require("../Helpers/jwtVerify");

const labour = express.Router();

//labour Info

labour.post("/labourcharages", jwtVerify, (req, res) => {
  const order_id = req.body.order_id;
  const service_name = req.body.service_name;
  const service_cost = req.body.service_cost;

  try {
    const checkCharge = `SELECT * FROM labour_chagre WHERE service_name='${service_name}' AND order_id='${order_id}'`;
    database.query(checkCharge, (error, results) => {
      if (error) {
        res.json({
          success: false,
          message: "DB Error",
          error,
        });
      } else {
        if (results.length === 0) {
          //add
          const addDetails = `INSERT INTO labour_chagre (order_id, service_name, service_cost) 
        VALUES ('${order_id}','${service_name}', '${service_cost}')`;
          database.query(addDetails, (error, results) => {
            if (error) {
              res.json({
                success: false,
                message: "DB Error",
                error,
              });
            } else {
              res.json({
                success: true,
                message: "Data added successfully",
              });
            }
          });
        } else {
          //already data is there
          res.json({
            success: false,
            message: "Data Already existed",
          });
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

module.exports = labour;
