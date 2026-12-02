"use strict";

var router = require('express').Router();

var inviteController = require('../controllers/invite.controller');

var verifyToken = require('../middleware/verifyToken');

var _require = require('../middleware/rateLimiters'),
    standardLimiter = _require.standardLimiter;

var validateEventObjectId = require('../middleware/validateEventObjectId');

var validateInviteObjectId = require('../middleware/validateInviteObjectId');

router.get("/", verifyToken, standardLimiter, inviteController.getMyInvites);
router.get('/events/:eventId', verifyToken, validateEventObjectId, standardLimiter, inviteController.findMyInvite);
router.post("/:eventId", verifyToken, validateEventObjectId, standardLimiter, inviteController.createInvite);
router.get('/:inviteId', verifyToken, validateInviteObjectId, standardLimiter, inviteController.getOneInvite);
router["delete"]('/:inviteId', verifyToken, validateInviteObjectId, standardLimiter, inviteController.deleteOneInvite);
module.exports = router;