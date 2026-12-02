"use strict";

var router = require('express').Router();

var guestController = require('../controllers/guest.controller');

var verifyToken = require('../middleware/verifyToken');

var _require = require('../middleware/rateLimiters'),
    standardLimiter = _require.standardLimiter;

var validateGuestObjectId = require('../middleware/validateGuestObjectId');

var upload = require('../middleware/upload');

var resizeImage = require('../middleware/resizeImage');

router.post("/", verifyToken, standardLimiter, upload.single("profileImage"), resizeImage, guestController.createOneGuest);
router.get("/", verifyToken, standardLimiter, guestController.getAllGuest);
router.get("/:guestId", verifyToken, validateGuestObjectId, standardLimiter, guestController.getOneGuest);
router.put("/:guestId", verifyToken, validateGuestObjectId, upload.single("profileImage"), resizeImage, standardLimiter, guestController.updateOneGuest);
router["delete"]("/:guestId", verifyToken, validateGuestObjectId, standardLimiter, guestController.deleteOneGuest);
module.exports = router;