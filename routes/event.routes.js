const router = require('express').Router()
const eventController = require('../controllers/event.controller')
const verifyToken = require('../middleware/verifyToken')
const { standardLimiter } = require('../Middleware/rateLimiters')
const validateObjectId = require('../Middleware/validateObjectId')


router.post("/", verifyToken,standardLimiter, eventController.createOneEvent );
router.get("/", standardLimiter,validateObjectId,eventController.getAllEvents );
router.get("/myEvents", verifyToken, validateObjectId,standardLimiter, eventController.getAllMyEvents );
router.get("/:eventId", verifyToken, validateObjectId,standardLimiter,eventController.getOneEvent );
router.put("/:eventId", verifyToken, validateObjectId,standardLimiter,eventController.updateOneEvent );
router.delete("/:eventId", verifyToken, validateObjectId,standardLimiter,eventController.deleteOneEvent );















module.exports = router