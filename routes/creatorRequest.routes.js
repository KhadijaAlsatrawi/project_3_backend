const router = require("express").Router()
const creatorRequestController = require("../controllers/creatorRequest.controller")

const verifyToken = require("../middleware/verifyToken")
const verifyAdmin = require("../middleware/verifyAdmin")

router.post("/", verifyToken, creatorRequestController.requestCreator)
router.get("/", verifyToken, verifyAdmin, creatorRequestController.getCreatorRequests)
router.put("/:userId/accept", verifyToken, verifyAdmin, creatorRequestController.acceptCreatorRequest)
router.put("/:userId/reject", verifyToken, verifyAdmin, creatorRequestController.rejectCreatorRequest)

module.exports = router