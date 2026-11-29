const connectToDB = require('./config/db.js')
const dotenv = require("dotenv").config()
const mongoose = require("mongoose")

const roleSeed = require("./seeds/roleSeed.js")


async function runSeeds() {
    await connectToDB()

    await roleSeed()

    await mongoose.disconnect()
}

runSeeds()
