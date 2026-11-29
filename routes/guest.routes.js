const router = require('express').Router()
const guestController = require('../controllers/guest.controller')
const verifyToken = require('../middleware/verifyToken')
const { standardLimiter } = require('../Middleware/rateLimiters')
const validateObjectId = require('../Middleware/validateObjectId')


router.post("/", verifyToken,standardLimiter, guestController.createOneGuest );
router.get("/", standardLimiter,validateObjectId,guestController.getAllGuest );
router.get("/:guestId", verifyToken, validateObjectId,standardLimiter,guestController.getOneGuest );
router.put("/:guestId", verifyToken, validateObjectId,standardLimiter,guestController.updateOneGuest );
router.delete("/:guestId", verifyToken, validateObjectId,standardLimiter,guestController.deleteOneGuest );
















module.exports = router