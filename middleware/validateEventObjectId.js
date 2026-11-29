const mongoose = require('mongoose')
function validateEventObjectId(req,res,next){
if (!mongoose.Types.ObjectId.isValid(req.params.eventId)) {
      return res.status(404).json({ message: "No event matching id provided" });
    }
next()
}

module.exports = validateEventObjectId