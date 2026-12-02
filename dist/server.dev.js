"use strict";

// imports
var express = require("express"); //importing express package


var app = express(); // creates a express application

var dotenv = require("dotenv").config(); //this allows me to use my .env values in this file


var morgan = require('morgan');

var cors = require('cors');

var connectToDB = require('./config/db.js');

var path = require("path"); // Routes Import


var authRoutes = require('./routes/auth.routes');

var guestRoutes = require('./routes/guest.routes.js');

var eventRoutes = require('./routes/event.routes.js');

var adminRoutes = require('./routes/admin.routes.js');

var inviteRoutes = require('./routes/invite.routes.js');

var creatorRequestRoutes = require('./routes/creatorRequest.routes.js'); // Middleware


app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173'
}));
app.use(express.json());
app.use(morgan('dev'));
app.use("/uploads", express["static"](path.join(__dirname, "uploads"))); // Routes

app.use('/auth', authRoutes);
app.use('/guests', guestRoutes);
app.use('/events', eventRoutes);
app.use('/admin', adminRoutes);
app.use('/invites', inviteRoutes);
app.use('/creator-requests', creatorRequestRoutes); // connect to database and listen on Port 3000

function startServer() {
  var PORT;
  return regeneratorRuntime.async(function startServer$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          PORT = process.env.PORT || 3000;
          _context.next = 3;
          return regeneratorRuntime.awrap(connectToDB());

        case 3:
          app.listen(PORT, function () {
            console.log("App is running on port ".concat(PORT));
          });

        case 4:
        case "end":
          return _context.stop();
      }
    }
  });
}

startServer();