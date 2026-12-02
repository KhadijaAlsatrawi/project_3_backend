const router = require('express').Router()
const guestController = require('../controllers/guest.controller')
const verifyToken = require('../middleware/verifyToken')
const { standardLimiter } = require('../middleware/rateLimiters')
const validateGuestObjectId = require('../middleware/validateGuestObjectId')
const upload = require('../middleware/upload')
const resizeImage = require('../middleware/resizeImage')


router.post("/", verifyToken, standardLimiter, upload.single("profileImage"), resizeImage, guestController.createOneGuest );
router.get("/", verifyToken, standardLimiter, guestController.getAllGuest );
router.get("/:guestId", verifyToken, validateGuestObjectId, standardLimiter,guestController.getOneGuest );
router.put("/:guestId", verifyToken, validateGuestObjectId, upload.single("profileImage"), resizeImage, standardLimiter,guestController.updateOneGuest );
router.delete("/:guestId", verifyToken, validateGuestObjectId, standardLimiter,guestController.deleteOneGuest );


module.exports = router