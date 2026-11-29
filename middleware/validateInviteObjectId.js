const mongoose = require('mongoose')
function validateInviteObjectId(req,res,next){
if (!mongoose.Types.ObjectId.isValid(req.params.inviteId)) {
      return res.status(404).json({ message: "No invite matching id provided" });
    }
next()
}

module.exports = validateInviteObjectId