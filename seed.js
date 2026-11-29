const connectToDB = require('./config/db.js')
const dotenv = require("dotenv").config()
const mongoose = require("mongoose")

const roleSeed = require("./seeds/roleSeed.js")
const categorySeed = require("./seeds/categorySeed.js")
const typeSeed = require("./seeds/typeSeed.js")


async function runSeeds() {
    await connectToDB()

    //await roleSeed()
    await categorySeed()
    await typeSeed()

    await mongoose.disconnect()
}

runSeeds()

