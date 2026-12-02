"use strict";

var router = require('express').Router();

var eventController = require('../controllers/event.controller');

var verifyToken = require('../middleware/verifyToken');

var _require = require('../middleware/rateLimiters'),
    standardLimiter = _require.standardLimiter;

var validateEventObjectId = require('../middleware/validateEventObjectId');

var validateGuestObjectId = require('../middleware/validateGuestObjectId');

var uploadEventImage = require('../middleware/uploadEventImage');

var verifyCreator = require('../middleware/verifyCreator');

router.post("/", verifyToken, standardLimiter, uploadEventImage, eventController.createOneEvent);

var upload = require('../middleware/upload');

var resizeImage = require('../middleware/resizeImage');

router.post("/", verifyToken, standardLimiter, upload.single("eventImage"), resizeImage, verifyCreator, eventController.createOneEvent);
router.get("/", standardLimiter, eventController.getAllEvents);
router.get("/my-events", verifyToken, standardLimiter, eventController.getMyEvents);
router.get('/types', verifyToken, standardLimiter, eventController.getAllTypes);
router.get('/categories', verifyToken, standardLimiter, eventController.getAllCategories);
router.get("/:eventId", validateEventObjectId, standardLimiter, eventController.getOneEvent);
router.put("/:eventId", verifyToken, validateEventObjectId, standardLimiter, uploadEventImage, verifyCreator, eventController.updateOneEvent);
router["delete"]("/:eventId", verifyToken, validateEventObjectId, standardLimiter, verifyCreator, eventController.deleteOneEvent);
router.post('/:eventId/add-guest', verifyToken, validateEventObjectId, standardLimiter, eventController.addGuest);
router.post('/:eventId/:guestId', verifyToken, validateEventObjectId, validateGuestObjectId, standardLimiter, eventController.removeGuest);
module.exports = router;