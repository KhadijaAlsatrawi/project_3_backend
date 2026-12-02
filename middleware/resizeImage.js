const sharp = require("sharp")
const path = require("path")
const fs = require("fs")
const { randomUUID } = require("crypto")

async function resizeImage(req, res, next) {
    if (!req.file) {
        return next()
    }

    const filename = `${randomUUID()}.jpeg`

    const uploadFolder = path.join(__dirname, "../uploads")

    fs.mkdirSync(uploadFolder, { recursive: true })

    try {
        await sharp(req.file.buffer)
            .rotate()
            .resize({
                width: 800,
                height: 800,
                fit: "inside",
                withoutEnlargement: true
            })
            .jpeg({ quality: 80 })
            .toFile(path.join(uploadFolder, filename))

    } catch (err) {
        console.log(err)

        return res.status(400).json({
            message: "Could not process image"
        })
    }

    req.imagePath = `/uploads/${filename}`

    next()
}

module.exports = resizeImage