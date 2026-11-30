const Event = require("../models/Event");
const Invite = require("../models/Invite");

const { customAlphabet } = require('nanoid');

async function createInvite(req, res) {
    try {
        if(!req.user.role === 'user'){
            return res.status(401).json({message: 'Unauthorized'})
        }

        const foundEvent = await Event.findById(req.params.eventId)

        if (!foundEvent) {
            return res.status(404).json({ message: 'Event not found' })
        }

        for(let oneAttendee of foundEvent.attendees){
            if(oneAttendee === req.user._id){
                return res.status(409).json({ message: 'User is already registered' })
            }
        }

        const generateNumericId = customAlphabet('0123456789', 12)
        const uniqueCode = generateNumericId()

        const createdInvite = await Invite.create({
            event: req.params.eventId,
            user: req.user._id,
            code: uniqueCode
        })
        await Event.findByIdAndUpdate(req.params.eventId, { $push: { attendees: req.user._id } }, { returnDocument: 'after', runValidators: true })

        res.status(201).json(createdInvite)
    } catch (err) {
        if (err.name === 'ValidationError') {
            return res.status(400).json({ message: err.message })
        }
        if (err.code === 11000) {
            return res.status(409).json({ message: 'Barcode collision, please try again' });
        }
        console.log(err)
        return res.status(500).json({ message: 'Internal Server Error' })
    }
}

async function getMyInvites(req, res) {
    try {
        const allInvites = await Invite.find({user: req.user._id}).populate('event').populate('user')
        res.status(200).json(allInvites)
    } catch (err) {
        console.log(err)
        return res.status(500).json({ message: 'Internal Server Error' })
    }
}

async function getOneInvite(req, res) {
    try {
        const foundInvite = await Invite.findById(req.params.inviteId).populate('event').populate('user')
        if (!foundInvite) {
            return res.status(404).json({ message: 'Invite not found' })
        }
        res.status(200).json(foundInvite)
    } catch (err) {
        console.log(err)
        return res.status(500).json({ message: 'Internal Server Error' })
    }
}

async function deleteOneInvite(req, res) {
    try {
        const foundInvite = await Invite.findById(req.params.inviteId)
        if (!foundInvite) {
            return res.status(404).json({ message: 'Invite not found' })
        }

        if (!foundInvite.user._id.equals(req.user._id)) {
            return res.status(403).json({ message: 'Cannot delete this invite' })
        }

        await Invite.findByIdAndDelete(req.params.inviteId)
        await Event.findByIdAndUpdate(foundInvite.event, { $pull: { attendees: req.user._id } }, { returnDocument: 'after', runValidators: true })

        res.sendStatus(204)
    } catch (err) {
        console.log(err)
        return res.status(500).json({ message: 'Internal Server Error' })
    }
}

async function findMyInvite(req, res) {
    try {
        const foundEvent = await Event.findById(req.params.eventId).populate('event').populate('user')
        if (!foundEvent) {
            return res.status(404).json({ message: 'Event not found' })
        }

        const foundInvite = await Invite.findOne({event: foundEvent._id, user: req.user._id})
         if (!foundInvite) {
            return res.status(404).json({ message: 'Invite not found' })
        }

        res.status(200).json(foundInvite)
    } catch (err) {
        console.log(err)
        return res.status(500).json({ message: 'Internal Server Error' })
    }
}

module.exports = {
    createInvite,
    getMyInvites,
    getOneInvite,
    deleteOneInvite,
    findMyInvite
}