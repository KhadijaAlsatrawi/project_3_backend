const fs = require("fs");
const path = require("path");
const { randomUUID } = require("crypto");
const multer = require("multer");

const imageDirectory = path.join(__dirname, "..", "uploads", "events");
const extensionByMimeType = {
    "image/jpeg": ".jpg",
    "image/png": ".png",
};

fs.mkdirSync(imageDirectory, { recursive: true });

const upload = multer({
    storage: multer.diskStorage({
        destination: imageDirectory,
        filename: (req, file, callback) => {
            callback(null, `${randomUUID()}${extensionByMimeType[file.mimetype]}`);
        },
    }),
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (req, file, callback) => {
        if (!extensionByMimeType[file.mimetype]) {
            callback(new Error("Event images must be PNG or JPEG files."));
            return;
        }

        callback(null, true);
    },
});

function uploadEventImage(req, res, next) {
    upload.single("eventImage")(req, res, (error) => {
        if (error) {
            const statusCode = error.code === "LIMIT_FILE_SIZE" ? 413 : 400;
            return res.status(statusCode).json({ message: error.message });
        }

        next();
    });
}

module.exports = uploadEventImage;
