const User = require("../models/User")
const Event = require("../models/Event")
const Guest = require("../models/Guest")
const Invite = require("../models/Invite")
const Type = require("../models/Type")
const Category = require("../models/Category")

async function getDashboardStats(req, res) {
    try {
        const today = new Date()
        today.setHours(0, 0, 0, 0)

        const totalUsers = await User.countDocuments()
        const totalEvents = await Event.countDocuments()
        const totalGuests = await Guest.countDocuments()
        const totalInvites = await Invite.countDocuments()
        const totalTypes = await Type.countDocuments()
        const totalCategories = await Category.countDocuments()

        const upcomingEvents = await Event.countDocuments({
            date: { $gte: today }
        })

        const pastEvents = await Event.countDocuments({
            date: { $lt: today }
        })

        const recentEvents = await Event.find()
            .sort({ createdAt: -1 })
            .limit(5)
            .populate("type")
            .populate("category")

        res.status(200).json({
            totalUsers,
            totalEvents,
            totalGuests,
            totalInvites,
            totalTypes,
            totalCategories,
            upcomingEvents,
            pastEvents,
            recentEvents
        })

    } catch (err) {
        console.log(err)
        res.status(500).json({
            message: "Internal Server Error"
        })
    }
}

module.exports = {
    getDashboardStats
}