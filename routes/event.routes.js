const router = require('express').Router()
const eventController = require('../controllers/event.controller')
const verifyToken = require('../middleware/verifyToken')
const { standardLimiter } = require('../Middleware/rateLimiters')
const validateEventObjectId = require('../middleware/validateEventObjectId')


router.post("/", verifyToken,standardLimiter, eventController.createOneEvent );
router.get("/", verifyToken, standardLimiter, eventController.getAllEvents );
router.get("/my-events", verifyToken, standardLimiter, eventController.getMyEvents );

router.get('/types', verifyToken, standardLimiter, eventController.getAllTypes)
router.get('/categories', verifyToken, standardLimiter, eventController.getAllCategories)

router.get('/invites/:inviteId', verifyToken, standardLimiter, eventController.getOneInvite)
router.post('/invites/:eventId', verifyToken, validateEventObjectId, standardLimiter, eventController.createInvite)
router.delete('/invites/:inviteId', verifyToken, standardLimiter, eventController.deleteOneInvite)

router.get("/:eventId", verifyToken, validateEventObjectId, standardLimiter,eventController.getOneEvent );
router.put("/:eventId", verifyToken, validateEventObjectId, standardLimiter,eventController.updateOneEvent );
router.delete("/:eventId", verifyToken, validateEventObjectId, standardLimiter,eventController.deleteOneEvent );

router.post('/:eventId/add-guest', verifyToken, validateEventObjectId, standardLimiter, eventController.addGuest)
router.post('/:eventId/:guestId', verifyToken, validateEventObjectId, standardLimiter, eventController.removeGuest)

module.exports = router