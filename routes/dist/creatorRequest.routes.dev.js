"use strict";

var router = require("express").Router();

var creatorRequestController = require("../controllers/creatorRequest.controller");

var verifyToken = require("../middleware/verifyToken");

var verifyAdmin = require("../middleware/verifyAdmin");

router.post("/", verifyToken, creatorRequestController.requestCreator);
router.get("/", verifyToken, verifyAdmin, creatorRequestController.getCreatorRequests);
router.put("/:userId/accept", verifyToken, verifyAdmin, creatorRequestController.acceptCreatorRequest);
router.put("/:userId/reject", verifyToken, verifyAdmin, creatorRequestController.rejectCreatorRequest);
module.exports = router;