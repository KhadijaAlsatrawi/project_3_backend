const router = require('express').Router()
const guestController = require('../controllers/guest.controller')
const verifyToken = require('../middleware/verifyToken')
const { standardLimiter } = require('../middleware/rateLimiters')
const validateGuestObjectId = require('../middleware/validateGuestObjectId')
const upload = require('../middleware/upload')
const resizeImage = require('../middleware/resizeImage')
const verifyCreator = require('../middleware/verifyCreator')


router.post("/", verifyToken, standardLimiter, upload.single("profileImage"), resizeImage, verifyCreator, guestController.createOneGuest );
router.get("/", standardLimiter, guestController.getAllGuest );
router.get("/:guestId", verifyToken, validateGuestObjectId, standardLimiter, verifyCreator, guestController.getOneGuest );
router.put("/:guestId", verifyToken, validateGuestObjectId, upload.single("profileImage"), resizeImage, verifyCreator, standardLimiter,guestController.updateOneGuest );
router.delete("/:guestId", verifyToken, validateGuestObjectId, standardLimiter, verifyCreator, guestController.deleteOneGuest );


module.exports = router