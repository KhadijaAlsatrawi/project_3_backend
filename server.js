// imports
const express = require("express") //importing express package
const app = express() // creates a express application
const dotenv = require("dotenv").config() //this allows me to use my .env values in this file
const morgan = require('morgan')
const cors = require('cors')
const path = require('path')
const connectToDB = require('./config/db.js')
const path = require("path")


// Routes Import
const authRoutes = require('./routes/auth.routes')
const guestRoutes = require('./routes/guest.routes.js')
const eventRoutes = require('./routes/event.routes.js')
const adminRoutes = require('./routes/admin.routes.js')
const inviteRoutes = require('./routes/invite.routes.js')
const creatorRequestRoutes = require('./routes/creatorRequest.routes.js')


// Middleware
app.use(
    cors({
        origin: process.env.CLIENT_URL || 'http://localhost:5173',
    })
);
app.use(express.json())
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))
app.use(morgan('dev'))
app.use("/uploads", express.static(
    path.join(__dirname, "uploads")
))



// Routes
app.use('/auth',authRoutes)
app.use('/guests',guestRoutes)
app.use('/events',eventRoutes)
app.use('/admin',adminRoutes)
app.use('/invites',inviteRoutes)
app.use('/creator-requests',creatorRequestRoutes)




// connect to database and listen on Port 3000
async function startServer() {
    const PORT = process.env.PORT || 3000;
    await connectToDB();

    app.listen(PORT, () => {
        console.log(`App is running on port ${PORT}`);
    });
}
startServer();