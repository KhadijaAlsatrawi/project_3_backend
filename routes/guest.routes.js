const router = require('express').Router()
const guestController = require('../controllers/guest.controller')
const verifyToken = require('../middleware/verifyToken')
const { standardLimiter } = require('../Middleware/rateLimiters')
const validateGuestObjectId = require('../middleware/validateGuestObjectId')


router.post("/", verifyToken, standardLimiter, guestController.createOneGuest );
router.get("/", verifyToken, standardLimiter, guestController.getAllGuest );
router.get("/:guestId", verifyToken, validateGuestObjectId, standardLimiter,guestController.getOneGuest );
router.put("/:guestId", verifyToken, validateGuestObjectId, standardLimiter,guestController.updateOneGuest );
router.delete("/:guestId", verifyToken, validateGuestObjectId, standardLimiter,guestController.deleteOneGuest );


module.exports = router