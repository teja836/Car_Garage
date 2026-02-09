const express = require("express");
const database = require("../Database/dbConnect");
const jwt = require("jsonwebtoken");
const jwtVerify = require("../Helpers/jwtVerify");

const billData = express.Router();

//bill info

billData.post("/createBill", jwtVerify, (req, res) => {
  const order_id = req.body.order_id;
  const service_name = req.body.service_name;
  const price = req.body.price;
  const quantity = req.body.quantity;
  const spare_part = req.body.spare_part;

  try {
    const checkBill = `SELECT * FROM bill_table WHERE order_id='${order_id}' AND service_name='${service_name}'`;
    database.query(checkBill, (error, results) => {
      if (error) {
        res.json({
          success: false,
          message: "DB Error",
        });
      } else {
        if (results.length === 0) {
          //add
          const addingBill = `INSERT INTO bill_table (order_id, service_name, price, quantity, spare_part)
          VALUES ('${order_id}', '${service_name}', '${price}', '${quantity}', '${spare_part}')`;
          database.query(addingBill, (error, results) => {
            if (error) {
              res.json({
                success: false,
                message: "DB Error",
                error,
              });
            } else {
              res.json({
                success: true,
                message: "Data Added Successfully",
                results,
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

module.exports = billData;
