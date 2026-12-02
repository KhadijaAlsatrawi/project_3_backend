"use strict";

var router = require('express').Router();

var guestController = require('../controllers/guest.controller');

var verifyToken = require('../middleware/verifyToken');

var _require = require('../middleware/rateLimiters'),
    standardLimiter = _require.standardLimiter;

var validateGuestObjectId = require('../middleware/validateGuestObjectId');

var upload = require('../middleware/upload');

var resizeImage = require('../middleware/resizeImage');

var verifyCreator = require('../middleware/verifyCreator');

router.post("/", verifyToken, standardLimiter, upload.single("profileImage"), resizeImage, verifyCreator, guestController.createOneGuest);
router.get("/", standardLimiter, guestController.getAllGuest);
router.get("/:guestId", verifyToken, validateGuestObjectId, standardLimiter, verifyCreator, guestController.getOneGuest);
router.put("/:guestId", verifyToken, validateGuestObjectId, upload.single("profileImage"), resizeImage, verifyCreator, standardLimiter, guestController.updateOneGuest);
router["delete"]("/:guestId", verifyToken, validateGuestObjectId, standardLimiter, verifyCreator, guestController.deleteOneGuest);
module.exports = router;