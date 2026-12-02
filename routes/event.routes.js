const router = require('express').Router()
const eventController = require('../controllers/event.controller')
const verifyToken = require('../middleware/verifyToken')
const { standardLimiter } = require('../middleware/rateLimiters')
const validateEventObjectId = require('../middleware/validateEventObjectId')
const validateGuestObjectId = require('../middleware/validateGuestObjectId')
const uploadEventImage = require('../middleware/uploadEventImage')
const verifyCreator = require('../middleware/verifyCreator')

router.post("/", verifyToken, standardLimiter, uploadEventImage, eventController.createOneEvent );
const upload = require('../middleware/upload')
const resizeImage = require('../middleware/resizeImage')


router.post("/", verifyToken,standardLimiter, upload.single("eventImage"), resizeImage, verifyCreator, eventController.createOneEvent );
router.get("/", standardLimiter, eventController.getAllEvents );
router.get("/my-events", verifyToken, standardLimiter, eventController.getMyEvents );

router.get('/types', verifyToken, standardLimiter, eventController.getAllTypes)
router.get('/categories', verifyToken, standardLimiter, eventController.getAllCategories)

router.get("/:eventId", validateEventObjectId, standardLimiter,eventController.getOneEvent );
router.put("/:eventId", verifyToken, validateEventObjectId, standardLimiter, uploadEventImage, verifyCreator, eventController.updateOneEvent );
router.delete("/:eventId", verifyToken, validateEventObjectId, standardLimiter, verifyCreator, eventController.deleteOneEvent );

router.post('/:eventId/add-guest', verifyToken, validateEventObjectId, standardLimiter, eventController.addGuest)
router.post('/:eventId/:guestId', verifyToken, validateEventObjectId, validateGuestObjectId, standardLimiter, eventController.removeGuest)

module.exports = router