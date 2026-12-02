const Guest = require('../models/Guest')

async function createOneGuest(req, res) {
    try {

        if(!req.user.role === 'creator'){
            return res.status(401).json({message: 'Unauthorized'})
        }

        const { fullName, email, phoneNumber } = req.body
        const createdGuest = await Guest.create({ fullName, email, phoneNumber, profileImage: req.imagePath, creator: req.user._id })

        res.status(201).json(createdGuest)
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

async function getAllGuest(req, res) {
    try {
        const allGuests = await Guest.find().select("fullName profileImage creator")
        res.status(200).json(allGuests)
    } catch (err) {
        console.log(err)
        return res.status(500).json({ message: 'Internal Server Error' })
    }
}

async function getOneGuest(req, res) {
    try {
        const foundGuest = await Guest.findById(req.params.guestId)

        if (!foundGuest) {
            return res.status(404).json({ message: 'Guest not found' })
        }

        res.status(200).json(foundGuest)
    } catch (err) {
        console.log(err)
        return res.status(500).json({ message: 'Internal Server Error' })
    }
}

async function updateOneGuest(req, res) {
    try {
        const foundGuest = await Guest.findById(req.params.guestId)

        if (!foundGuest) {
            return res.status(404).json({ message: 'Guest not found' })
        }

        if(!foundGuest.creator.equals(req.user._id)){
            return res.status(403).json({ message: 'Cannot update this guest' })
        }

        const { fullName, email, phoneNumber } = req.body
        const updatedGuest = await Guest.findByIdAndUpdate(req.params.guestId, { fullName, email, phoneNumber, profileImage: req.imagePath || foundGuest.profileImage },{returnDocument:'after',runValidators:true})

        res.status(200).json(updatedGuest)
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

async function deleteOneGuest(req, res) {
    try {
        const foundGuest = await Guest.findById(req.params.guestId)

        if (!foundGuest) {
            return res.status(404).json({ message: 'Guest not found' })
        }

        if(!foundGuest.creator.equals(req.user._id)){
            return res.status(403).json({ message: 'Cannot delete this guest' })
        }

        await Guest.findByIdAndDelete(req.params.guestId)
        res.sendStatus(204)
    } catch (err) {
        console.log(err)
        return res.status(500).json({ message: 'Internal Server Error' })
    }
}

module.exports = {
    createOneGuest,
    getAllGuest,
    getOneGuest,
    updateOneGuest,
    deleteOneGuest
}