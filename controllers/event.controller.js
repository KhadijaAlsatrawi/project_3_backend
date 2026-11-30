const Event = require("../models/Event");
const Type = require("../models/Type");
const Category = require("../models/Category");
const Invite = require("../models/Invite");
const Guest = require("../models/Guest")
const { customAlphabet } = require('nanoid');

const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/

async function createOneEvent(req, res) {
    try {
        if(!req.user.role === 'creator'){
            return res.status(401).json({message: 'Unauthorized'})
        }

        const validTime = req.body.time.match(timeRegex)

        if(!validTime){
            return res.status(400).json({ message: 'Invalid time format'})
        }

        const newEvent = await Event.create({
            name: req.body.name,
            date: req.body.date,
            time: req.body.time,
            location: req.body.location,
            description: req.body.description,
            numberOfAttendees: req.body.numberOfAttendees,
            type: req.body.type,
            category: req.body.category,
            guests: req.body.guests,
            creator: req.user._id,
        })

        res.status(201).json(newEvent)
    } catch (err) {
        if (err.name === 'ValidationError') {
            return res.status(400).json({ message: err.message })
        }
        console.log(err)
        res.status(500).json({ message: 'Internal Server Error' })
    }
}

async function getAllEvents(req, res) {
    try {
        const allEvents = await Event.find().populate('type').populate('category').populate('guests').populate('attendees')
        res.status(200).json(allEvents)
    } catch (err) {
        console.log(err)
        res.status(500).json({ message: 'Internal Server Error' })
    }
}

async function getMyEvents(req, res) {
    try {
        const MyEvents = await Event.find({ creator: req.user._id }).populate('type').populate('category').populate('guests').populate('attendees')
        res.status(200).json(MyEvents)
    } catch (err) {
        console.log(err)
        res.status(500).json({ message: 'Internal Server Error' })
    }
}

async function getOneEvent(req, res) {
    try {
        const oneEvent = await Event.findById(req.params.eventId).populate('type').populate('category').populate('guests').populate('attendees')
        if (!oneEvent) {
            return res.status(404).json({ message: 'Event not found' })
        }

        res.status(200).json(oneEvent)
    } catch (err) {
        console.log(err)
        res.status(500).json({ message: 'Internal Server Error' })
    }
}

async function updateOneEvent(req, res) {
    try {
        const oneEvent = await Event.findById(req.params.eventId)
        if (!oneEvent) {
            return res.status(404).json({ message: 'Event not found' })
        }

        if (!oneEvent.creator.equals(req.user._id)) {
            return res.status(403).json({ message: 'Cannot Update This Event' })
        }

        const validTime = req.body.time.match(timeRegex)

        if(!validTime){
            return res.status(400).json({ message: 'Invalid time format'})
        }

        const updateEvent = await Event.findByIdAndUpdate(req.params.eventId, {
            name: req.body.name,
            date: req.body.date,
            time: req.body.time,
            location: req.body.location,
            description: req.body.description,
            numberOfAttendees: req.body.numberOfAttendees,
            type: req.body.type,
            category: req.body.category,
            guests: req.body.guests,
            creator: req.user._id,
        }, { returnDocument: 'after', runValidators: true })
 
        res.status(200).json(updateEvent)
    } catch (err) {
        console.log(err);
        if (err.name === "ValidationError") {
            return res.status(400).json({
                message: err.message,
            });
        }
        return res.status(500).json({
            message: "Internal Server Error",
        });

    }
}

async function deleteOneEvent(req, res) {
    try {
        const foundEvent = await Event.findById(req.params.eventId)
        if (!foundEvent) {
            return res.status(404).json({ message: 'Event not found' })
        }

        if (!foundEvent.creator.equals(req.user._id)) {
            return res.status(403).json({ message: 'Cannot delete this event' })
        }

        await Event.findByIdAndDelete(req.params.eventId)
        res.status(204).send()
    } catch (err) {
        console.log(err)
        return res.status(500).json({ message: 'Internal Server Error' })
    }
}

async function getAllTypes(req, res) {
    try {
        const allTypes = await Type.find()

        res.status(200).json(allTypes)
    } catch (err) {
        console.log(err)
        return res.status(500).json({ message: 'Internal Server Error' })
    }
}

async function getAllCategories(req, res) {
    try {
        const allCategory = await Category.find()

        res.status(200).json(allCategory)
    } catch (err) {
        console.log(err)
        return res.status(500).json({ message: 'Internal Server Error' })
    }
}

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
        const updatedEvent = await Event.findByIdAndUpdate(req.params.eventId, { $push: { attendees: req.user._id } }, { returnDocument: 'after', runValidators: true })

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

async function addGuest(req, res) {
    try {
        const foundEvent = await Event.findById(req.params.eventId)
        if (!foundEvent) {
            return res.status(404).json({ message: 'Event not found' })
        }

        if (!foundEvent.creator.equals(req.user._id)) {
            return res.status(403).json({ message: 'Cannot update this event' })
        }

        for(let oneGuest of foundEvent.guests){
            if(oneGuest === req.body.guestId){
                return res.status(409).json({ message: 'Guest is already added' })
            }
        }

        const updatedEvent = await Event.findByIdAndUpdate(req.params.eventId, { $push: { guests: req.body.guestId } }, { returnDocument: 'after', runValidators: true })
        res.status(200).json(updatedEvent)
    } catch (err) {
        console.log(err)
        return res.status(500).json({ message: 'Internal Server Error' })
    }
}

async function removeGuest(req, res) {
    try {
        const foundEvent = await Event.findById(req.params.eventId)
        if (!foundEvent) {
            return res.status(404).json({ message: 'Event not found' })
        }

        if (!foundEvent.creator.equals(req.user._id)) {
            return res.status(403).json({ message: 'Cannot update this event' })
        }

        for(let oneGuest of foundEvent.guests){
            if(!oneGuest === req.body.guestId){
                return res.status(409).json({ message: 'Guest is not added' })
            }
        }

        const updatedEvent = await Event.findByIdAndUpdate(req.params.eventId, { $pull: { guests: req.params.guestId } }, { returnDocument: 'after', runValidators: true })
        res.status(200).json(updatedEvent)
    } catch (err) {
        console.log(err)
        return res.status(500).json({ message: 'Internal Server Error' })
    }
}

module.exports = {
    getAllEvents,
    getMyEvents,
    getOneEvent,
    createOneEvent,
    updateOneEvent,
    deleteOneEvent,

    getAllTypes,
    getAllCategories,

    createInvite,
    getOneInvite,
    deleteOneInvite,

    addGuest,
    removeGuest
}