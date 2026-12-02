const User = require("../models/User")
const Role = require("../models/Role")

async function requestCreator(req, res) {
    try {
        const userRole = await Role.findOne({ name: "user" })

        if (!userRole) {
            return res.status(500).json({
                message: "User role not found"
            })
        }

        const updatedUser = await User.findOneAndUpdate(
            {
                _id: req.user._id,
                role: userRole._id,
                $or: [
                    { creatorRequest: { $in: ["none", "rejected"] } },
                    { creatorRequest: { $exists: false } }
                ]
            },
            {
                creatorRequest: "pending"
            },
            { returnDocument: "after", runValidators: true }
        ).select("-hashedPassword")

        if (!updatedUser) {
            return res.status(400).json({
                message: "You can't submit another request"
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

async function getCreatorRequests(req, res) {
    try {
        const requests = await User.find({
            creatorRequest: "pending"
        })
        .select("fullName email role creatorRequest")
        .populate("role")

        res.status(200).json(requests)

    } catch (err) {
        console.log(err)

        res.status(500).json({
            message: "Internal Server Error"
        })
    }
}

async function acceptCreatorRequest(req, res) {
    try {
        const userRole = await Role.findOne({ name: "user" })
        const creatorRole = await Role.findOne({ name: "creator" })

        if (!userRole || !creatorRole) {
            return res.status(500).json({
                message: "Required role not found"
            })
        }

        const updatedUser = await User.findOneAndUpdate(
            {
                _id: req.params.userId,
                creatorRequest: "pending",
                role: userRole._id
            },
            {
                role: creatorRole._id,
                creatorRequest: "accepted"
            },
            { returnDocument: "after", runValidators: true }
        ).select("-hashedPassword")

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
        const userRole = await Role.findOne({ name: "user" })

        if (!userRole) {
            return res.status(500).json({
                message: "User role not found"
            })
        }

        const updatedUser = await User.findOneAndUpdate(
            {
                _id: req.params.userId,
                creatorRequest: "pending",
                role: userRole._id
            },
            {
                creatorRequest: "rejected"
            },
            { returnDocument: "after", runValidators: true }
        ).select("-hashedPassword")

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