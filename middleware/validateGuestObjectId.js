const mongoose = require('mongoose')
function validateGuestObjectId(req,res,next){
if (!mongoose.Types.ObjectId.isValid(req.params.guestId)) {
      return res.status(404).json({ message: "No guest matching id provided" });
    }
next()
}

module.exports = validateGuestObjectId