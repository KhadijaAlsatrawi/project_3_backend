"use strict";

var router = require("express").Router();

var adminController = require("../controllers/admin.controller");

var verifyToken = require("../middleware/verifyToken");

var verifyAdmin = require("../middleware/verifyAdmin");

router.get("/stats", verifyToken, verifyAdmin, adminController.getDashboardStats);
module.exports = router;