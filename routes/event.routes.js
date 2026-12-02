const router = require('express').Router()
const eventController = require('../controllers/event.controller')
const verifyToken = require('../middleware/verifyToken')
const { standardLimiter } = require('../middleware/rateLimiters')
const validateEventObjectId = require('../middleware/validateEventObjectId')
const validateGuestObjectId = require('../middleware/validateGuestObjectId')
const verifyCreator = require('../middleware/verifyCreator')
const upload = require('../middleware/upload')
const resizeImage = require('../middleware/resizeImage')

router.post("/", verifyToken, verifyCreator, standardLimiter, upload.single("eventImage"), resizeImage, eventController.createOneEvent)

router.get("/", standardLimiter, eventController.getAllEvents)

router.get("/my-events", verifyToken, standardLimiter, eventController.getMyEvents)

router.get('/types', verifyToken, standardLimiter, eventController.getAllTypes)

router.get('/categories', verifyToken, standardLimiter, eventController.getAllCategories)

router.get("/:eventId", validateEventObjectId, standardLimiter, eventController.getOneEvent)

router.put("/:eventId", verifyToken, verifyCreator, validateEventObjectId, standardLimiter, upload.single("eventImage"), resizeImage, eventController.updateOneEvent)

router.delete("/:eventId", verifyToken, verifyCreator, validateEventObjectId, standardLimiter, eventController.deleteOneEvent)

// Add a guest to an event
router.post('/:eventId/add-guest', verifyToken, verifyCreator, validateEventObjectId, standardLimiter, eventController.addGuest)

// Remove a guest from an event
router.post('/:eventId/:guestId', verifyToken, verifyCreator, validateEventObjectId, validateGuestObjectId, standardLimiter, eventController.removeGuest)

module.exports = router