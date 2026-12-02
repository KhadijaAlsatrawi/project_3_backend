const Event = require("../models/Event");
const Type = require("../models/Type");
const Category = require("../models/Category");
const Invite = require("../models/Invite");
const Guest = require("../models/Guest")
const { customAlphabet } = require('nanoid');
const fs = require("fs");
const path = require("path");

const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/
const eventImageDirectory = path.resolve(__dirname, "../uploads");

async function removeEventImageFile(filePath) {
    if (!filePath) return;

    try {
        await fs.promises.unlink(filePath);
    } catch (error) {
        if (error.code !== "ENOENT") {
            console.error("Failed to remove event image:", error);
        }
    }
}

function getStoredEventImagePath(imageUrl) {
    if (typeof imageUrl !== "string") {
        return null
    }

    if (imageUrl.startsWith("/uploads/events/")) {
        return path.join(
            eventImageDirectory,
            "events",
            path.basename(imageUrl)
        )
    }

    if (imageUrl.startsWith("/uploads/")) {
        return path.join(
            eventImageDirectory,
            path.basename(imageUrl)
        )
    }

    return null
}

async function removeStoredEventImage(imageUrl) {
    await removeEventImageFile(getStoredEventImagePath(imageUrl));
}

async function createOneEvent(req, res) {
    try {
        if(req.user.role !== 'creator'){
            await removeEventImageFile(req.file?.path);
            return res.status(401).json({message: 'Unauthorized'})
        }

        const validTime = typeof req.body.time === "string" && req.body.time.match(timeRegex)

        if(!validTime){
            await removeEventImageFile(req.file?.path);
            return res.status(400).json({ message: 'Invalid time format'})
        }

        const newEvent = await Event.create({
            name: req.body.name,
            date: req.body.date,
            time: req.body.time,
            location: req.body.location,
            latitude: req.body.latitude,
            longitude: req.body.longitude,
            description: req.body.description,
            numberOfAttendees: req.body.numberOfAttendees,
            type: req.body.type,
            category: req.body.category,
            guests: req.body.guests,
            creator: req.user._id,
            eventImage: req.imagePath
        })

        res.status(201).json(newEvent)
    } catch (err) {
        await removeEventImageFile(req.file?.path);
        if (err.name === 'ValidationError') {
            return res.status(400).json({ message: err.message })
        }
        console.log(err)
        res.status(500).json({ message: 'Internal Server Error' })
    }
}

async function getAllEvents(req, res) {
    try {
        const allEvents = await Event.find().populate('type').populate('category').populate('guests')
        res.status(200).json(allEvents)
    } catch (err) {
        console.log(err)
        res.status(500).json({ message: 'Internal Server Error' })
    }
}

async function getMyEvents(req, res) {
    try {
        const MyEvents = await Event.find({ creator: req.user._id }).populate('type').populate('category')
        res.status(200).json(MyEvents)
    } catch (err) {
        console.log(err)
        res.status(500).json({ message: 'Internal Server Error' })
    }
}

async function getOneEvent(req, res) {
    try {
        const oneEvent = await Event.findById(req.params.eventId).populate('type').populate('category').populate('guests')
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
        const oneEvent = await Event.findById(req.params.eventId).populate('type').populate('category').populate('guests')
        if (!oneEvent) {
            await removeEventImageFile(req.file?.path);
            return res.status(404).json({ message: 'Event not found' })
        }

        if (!oneEvent.creator.equals(req.user._id)) {
            await removeEventImageFile(req.file?.path);
            return res.status(403).json({ message: 'Cannot Update This Event' })
        }

        const validTime = typeof req.body.time === "string" && req.body.time.match(timeRegex)

        if(!validTime){
            await removeEventImageFile(req.file?.path);
            return res.status(400).json({ message: 'Invalid time format'})
        }

        const updateEvent = await Event.findByIdAndUpdate(req.params.eventId, {
            name: req.body.name,
            date: req.body.date,
            time: req.body.time,
            location: req.body.location,
            latitude: req.body.latitude,
            longitude: req.body.longitude,
            description: req.body.description,
            eventImage: req.imagePath || oneEvent.eventImage,
            numberOfAttendees: req.body.numberOfAttendees,
            type: req.body.type,
            category: req.body.category,
            guests: req.body.guests !== undefined ? req.body.guests : oneEvent.guests,
            creator: req.user._id,
        }, { returnDocument: 'after', runValidators: true })
        
        if (req.imagePath && oneEvent.eventImage) {
            await removeStoredEventImage(oneEvent.eventImage);
        }

        res.status(200).json(updateEvent)
    } catch (err) {
        await removeEventImageFile(req.file?.path);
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
        await removeStoredEventImage(foundEvent.eventImage)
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

async function addGuest(req, res) {
    try {
        const foundEvent = await Event.findById(req.params.eventId)

        if (!foundEvent) {
            return res.status(404).json({
                message: 'Event not found'
            })
        }

        // Check whether the creator owns the event
        if (!foundEvent.creator.equals(req.user._id)) {
            return res.status(403).json({
                message: 'Cannot update this event'
            })
        }

        // Check whether the guest ID is provided and valid
        if (
            typeof req.body.guestId !== "string" ||
            !/^[a-fA-F0-9]{24}$/.test(req.body.guestId)
        ) {
            return res.status(400).json({
                message: 'Invalid guest ID'
            })
        }

        // Check whether the guest exists
        const foundGuest = await Guest.findById(req.body.guestId)

        if (!foundGuest) {
            return res.status(404).json({
                message: 'Guest not found'
            })
        }

        // Check whether the guest is already added
        for (let oneGuest of foundEvent.guests) {
            if (oneGuest.equals(req.body.guestId)) {
                return res.status(409).json({
                    message: 'Guest is already added'
                })
            }
        }

        // Add the guest to the event
        const updatedEvent = await Event.findByIdAndUpdate(
            req.params.eventId,
            {
                $addToSet: {
                    guests: req.body.guestId
                }
            },
            {
                returnDocument: 'after',
                runValidators: true
            }
        ).populate('guests')

        res.status(200).json(updatedEvent)

    } catch (err) {
        console.log(err)

        res.status(500).json({
            message: 'Internal Server Error'
        })
    }
}

async function removeGuest(req, res) {
    try {
        const foundEvent = await Event.findById(req.params.eventId)
            .populate('type')
            .populate('category')
            .populate('guests')
            .populate('attendees')

        if (!foundEvent) {
            return res.status(404).json({
                message: 'Event not found'
            })
        }

        // Check whether the creator owns the event
        if (!foundEvent.creator.equals(req.user._id)) {
            return res.status(403).json({
                message: 'Cannot update this event'
            })
        }

        // Check whether the guest is added to the event
        const isAdded = foundEvent.guests.some(
            (oneGuest) => oneGuest._id.equals(req.params.guestId)
        )

        if (!isAdded) {
            return res.status(409).json({
                message: 'Guest is not added'
            })
        }

        // Remove the guest from the event
        const updatedEvent = await Event.findByIdAndUpdate(
            req.params.eventId,
            {
                $pull: {
                    guests: req.params.guestId
                }
            },
            {
                returnDocument: 'after',
                runValidators: true
            }
        ).populate('guests')

        res.status(200).json(updatedEvent)

    } catch (err) {
        console.log(err)

        res.status(500).json({
            message: 'Internal Server Error'
        })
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
    addGuest,
    removeGuest
}