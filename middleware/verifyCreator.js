function verifyCreator(req, res, next) {
    if (!req.user || req.user.role !== "creator") {
        return res.status(403).json({
            message: "Creator Access Only"
        })
    }

    next()
}

module.exports = verifyCreator