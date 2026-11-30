const router = require("express").Router()
const adminController = require("../controllers/admin.controller")
const verifyToken = require("../middleware/verifyToken")
const verifyAdmin = require("../middleware/verifyAdmin")

router.get("/stats", verifyToken, verifyAdmin, adminController.getDashboardStats)

module.exports = router