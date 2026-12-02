"use strict";

var router = require('express').Router();

var eventController = require('../controllers/event.controller');

var verifyToken = require('../middleware/verifyToken');

var _require = require('../middleware/rateLimiters'),
    standardLimiter = _require.standardLimiter;

var validateEventObjectId = require('../middleware/validateEventObjectId');

var validateGuestObjectId = require('../middleware/validateGuestObjectId');

var verifyCreator = require('../middleware/verifyCreator');

var upload = require('../middleware/upload');

var resizeImage = require('../middleware/resizeImage');

router.post("/", verifyToken, verifyCreator, standardLimiter, upload.single("eventImage"), resizeImage, eventController.createOneEvent);
router.get("/", standardLimiter, eventController.getAllEvents);
router.get("/my-events", verifyToken, standardLimiter, eventController.getMyEvents);
router.get('/types', verifyToken, standardLimiter, eventController.getAllTypes);
router.get('/categories', verifyToken, standardLimiter, eventController.getAllCategories);
router.get("/:eventId", validateEventObjectId, standardLimiter, eventController.getOneEvent);
router.put("/:eventId", verifyToken, verifyCreator, validateEventObjectId, standardLimiter, upload.single("eventImage"), resizeImage, eventController.updateOneEvent);
router["delete"]("/:eventId", verifyToken, verifyCreator, validateEventObjectId, standardLimiter, eventController.deleteOneEvent); // Add a guest to an event

router.post('/:eventId/add-guest', verifyToken, verifyCreator, validateEventObjectId, standardLimiter, eventController.addGuest); // Remove a guest from an event

router.post('/:eventId/:guestId', verifyToken, verifyCreator, validateEventObjectId, validateGuestObjectId, standardLimiter, eventController.removeGuest);
module.exports = router;