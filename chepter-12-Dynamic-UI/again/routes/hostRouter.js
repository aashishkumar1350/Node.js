// Core Module
const path = require('path');

// External Module
const express = require('express');
const hostRouter = express.Router();

// Local Module
const rootDir = require("../utils/pathUtil");

hostRouter.get("/add-home", (req, res, next) => {
  res.render('addHome',{title: 'Add home to airbnb '})
})

const registeredHome =[]

hostRouter.post("/add-home", (req, res, next) => {
  console.log("Registered home successfully ", req.body, req.body.houseName)
  registeredHome.push({houseName: req.body.houseName, housePrice: req.body.housePrice})
  res.render('homeAdded', { title: 'Home Added Successfully' });
})

exports.hostRouter = hostRouter;
exports.registeredHome =registeredHome;