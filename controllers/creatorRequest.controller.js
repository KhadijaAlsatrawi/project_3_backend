const User = require("../models/User")

async function requestCreator(req, res){
    try{
        const updatedUser = await User.findOneAndUpdate(
            {
                // which user should we update
                _id: req.user._id,
                role: "user",
                creatorRequest: { $in: ["none", "rejected"]}
            },
            // update to pending
            {
                creatorRequest: "pending"
            },
            // return updated document
            {returnDocument: "after"}
            // excludes the password
        ).select("-password")

        if(!updatedUser){
            return res.status(400).json({
                message: "You can't submit another request"
            })
        }

        res.status(200).json(updatedUser)

    } catch(err) {
        console.log(err)
        res.status(500).json({
            message: "Internal Server Error"
        })

    }
}

async function getCreatorRequests(req, res){
    try{
        const requests = await User.find({
            creatorRequest: "pending"
        }).select("username email role creatorRequest")

        res.status(300).json(requests)

    } catch(err){
        console.log(err)
        res.status(500).json({
            message: "Internal Server Error"
        })
    }
}

async function acceptCreatorRequest(req, res) {
    try {
        const updatedUser = await User.findOneAndUpdate(
            {
                _id: req.params.userId,
                creatorRequest: "pending",
                role: "user"
            },
            {
                role: "creator",
                creatorRequest: "accepted"
            },
            { returnDocument: "after" }
        ).select("-password")

        if (!updatedUser) {
            return res.status(404).json({
                message: "Pending request not found"
            })
        }

        res.status(200).json(updatedUser)

    } catch (err) {
        console.log(err)
        res.status(500).json({
            message: "Internal Server Error"
        })
    }
}

async function rejectCreatorRequest(req, res) {
    try {
        const updatedUser = await User.findOneAndUpdate(
            {
                _id: req.params.userId,
                creatorRequest: "pending",
                role: "user"
            },
            {
                creatorRequest: "rejected"
            },
            { returnDocument: "after" }
        ).select("-password")

        if (!updatedUser) {
            return res.status(404).json({
                message: "Pending request not found"
            })
        }

        res.status(200).json(updatedUser)

    } catch (err) {
        console.log(err)
        res.status(500).json({
            message: "Internal Server Error"
        })
    }
}

module.exports = {
    requestCreator,
    getCreatorRequests,
    acceptCreatorRequest,
    rejectCreatorRequest
}