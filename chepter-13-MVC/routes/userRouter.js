// Core Modules
const path = require('path');

// External Module
const express = require('express');
const userRouter = express.Router();
const homesController = require("../controllers/homes");

// Local Module
const rootDir = require("../utils/pathUtil");
const { registeredHome } = require('./hostRouter');
 
userRouter.get("/", homesController.getHomes);

module.exports = userRouter;