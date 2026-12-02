const router = require('express').Router()
const inviteController = require('../controllers/invite.controller')
const verifyToken = require('../middleware/verifyToken')
const { standardLimiter } = require('../middleware/rateLimiters')
const validateEventObjectId = require('../middleware/validateEventObjectId')
const validateInviteObjectId = require('../middleware/validateInviteObjectId')


router.get("/", verifyToken, standardLimiter, inviteController.getMyInvites );
router.get('/events/:eventId', verifyToken, validateEventObjectId, standardLimiter, inviteController.findMyInvite )
router.post("/:eventId", verifyToken, validateEventObjectId, standardLimiter, inviteController.createInvite );
router.get('/:inviteId', verifyToken, validateInviteObjectId, standardLimiter, inviteController.getOneInvite)
router.delete('/:inviteId', verifyToken, validateInviteObjectId, standardLimiter, inviteController.deleteOneInvite)

module.exports = router