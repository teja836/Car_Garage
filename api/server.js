const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config();

const database = require("./Database/dbConnect");

const adminController = require("./Controllers/AdminAccountController");
const vechileData = require("./Controllers/vehicleController");
const billingData = require("./Controllers/billController");
const labourCharges = require("./Controllers/labourCharge");

const app = express();

app.use(express.json());

app.use(
  cors({
    origin: "*",
  }),
);

app.listen("3045", (req, res) => {
  console.log("Working at 3045");
});

app.use("/api/admin", adminController);
app.use("/api/vechile", vechileData);
app.use("/api/billData", billingData);
app.use("/api/labour", labourCharges);

app.get("/", (req, res) => {
  res.json({
    name: "Teja",
    siteTest: "Working",
  });
});
