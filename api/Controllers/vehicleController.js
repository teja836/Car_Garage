const express = require("express");
const database = require("../Database/dbConnect");
const jwt = require("jsonwebtoken");
const jwtVerify = require("../Helpers/jwtVerify");

const vechile = express.Router();

// vechile info
vechile.post("/addvechile", jwtVerify, (req, res) => {
  const order_id = Math.floor(1000000 + Math.random() * 9000000);
  const taken_date = req.body.taken_date;
  const vehicle_number = req.body.vehicle_number;
  const vehicle_brand = req.body.vehicle_brand;
  const customer_name = req.body.customer_name;
  const customer_number = req.body.customer_number;
  const customer_email = req.body.customer_email;
  const vehicle_recived_by = req.body.vehicle_recived_by;
  const vehicle_collected_by = req.body.vehicle_collected_by;
  const work_status = req.body.work_status;
  try {
    const checkVechile = `SELECT * FROM vehicle_info WHERE vehicle_number='${vehicle_number}' AND customer_number='${customer_number}' AND deleted='0'`;
    database.query(checkVechile, (error, results) => {
      if (error) {
        res.json({
          success: false,
          message: "DB Error",
          error,
        });
      } else {
        if (results.length === 0) {
          //add
          const addDetails = `INSERT INTO vehicle_info (order_id, taken_date, vehicle_number, vehicle_brand, customer_name, customer_number,
        customer_email, vehicle_recived_by, vehicle_collected_by, work_status) VALUES ('${order_id}','${taken_date}', '${vehicle_number}','${vehicle_brand}','${customer_name}','${customer_number}',
        '${customer_email}','${vehicle_recived_by}','${vehicle_collected_by}','${work_status}')`;
          database.query(addDetails, (error, results) => {
            if (error) {
              res.json({
                success: false,
                message: "DB Error",
                error,
              });
            } else {
              //bill table insert
              res.json({
                success: true,
                message: "Data Added Successfully",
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

//read
vechile.get("/getdata", jwtVerify, (req, res) => {
  try {
    const getVechileData = `SELECT * FROM vehicle_info WHERE deleted='0'`;
    database.query(getVechileData, (error, results) => {
      if (error) {
        res.json({
          success: false,
          message: "DB Error",
          error,
        });
      } else {
        res.json({
          success: true,
          results,
        });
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

vechile.get("/getvechiledata/:vid", jwtVerify, (req, res) => {
  const vid = req.params.vid;
  try {
    const getVechileData = `SELECT * FROM vehicle_info WHERE id='${vid}' AND deleted='0'`;
    database.query(getVechileData, (error, results) => {
      if (error) {
        res.json({
          success: false,
          message: "DB Error",
          error,
        });
      } else {
        res.json({
          success: true,
          results,
        });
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

//update
vechile.put("/updateVechiledata", jwtVerify, (req, res) => {
  const order_id = req.body.order_id;
  const taken_date = req.body.taken_date;
  const vehicle_number = req.body.vehicle_number;
  const vehicle_brand = req.body.vehicle_brand;
  const customer_name = req.body.customer_name;
  const customer_number = req.body.customer_number;
  const customer_email = req.body.customer_email;
  const vehicle_recived_by = req.body.vehicle_recived_by;
  const vehicle_collected_by = req.body.vehicle_collected_by;
  const work_status = req.body.work_status;
  try {
    const updateVechileData = `UPDATE vehicle_info SET 
    taken_date='${taken_date}',
    vehicle_number='${vehicle_number}',
    vehicle_brand='${vehicle_brand}',
    customer_name='${customer_name}',
    customer_number='${customer_number}', 
    customer_email='${customer_email}',
    vehicle_recived_by='${vehicle_recived_by}',
    vehicle_collected_by='${vehicle_collected_by}',
    work_status='${work_status}'
    WHERE order_id ='${order_id}'`;
    database.query(updateVechileData, (error, results) => {
      if (error) {
        res.json({
          success: false,
          message: "DB Error",
          error,
        });
      } else {
        res.json({
          success: true,
          message: "data updated successfully",
          results,
        });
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

//delete
vechile.delete("/deleteVechiledata/:vid", jwtVerify, (req, res) => {
  const vid = req.params.vid;
  try {
    const deleteVechileData = `UPDATE vehicle_info SET deleted='1' WHERE id ='${vid}'`;
    database.query(deleteVechileData, (error, results) => {
      if (error) {
        res.json({
          success: false,
          message: "DB Error",
          error,
        });
      } else {
        res.json({
          success: true,
          message: "data deleted successfully",
          results,
        });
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


module.exports = vechile;
