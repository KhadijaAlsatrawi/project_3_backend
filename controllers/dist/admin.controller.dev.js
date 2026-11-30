"use strict";

var User = require("../models/User");

var Event = require("../models/Event");

var Guest = require("../models/Guest");

var Invite = require("../models/Invite");

var Type = require("../models/Type");

var Category = require("../models/Category");

function getDashboardStats(req, res) {
  var today, totalUsers, totalEvents, totalGuests, totalInvites, totalTypes, totalCategories, upcomingEvents, pastEvents, recentEvents;
  return regeneratorRuntime.async(function getDashboardStats$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          _context.prev = 0;
          today = new Date();
          today.setHours(0, 0, 0, 0);
          _context.next = 5;
          return regeneratorRuntime.awrap(User.countDocuments());

        case 5:
          totalUsers = _context.sent;
          _context.next = 8;
          return regeneratorRuntime.awrap(Event.countDocuments());

        case 8:
          totalEvents = _context.sent;
          _context.next = 11;
          return regeneratorRuntime.awrap(Guest.countDocuments());

        case 11:
          totalGuests = _context.sent;
          _context.next = 14;
          return regeneratorRuntime.awrap(Invite.countDocuments());

        case 14:
          totalInvites = _context.sent;
          _context.next = 17;
          return regeneratorRuntime.awrap(Type.countDocuments());

        case 17:
          totalTypes = _context.sent;
          _context.next = 20;
          return regeneratorRuntime.awrap(Category.countDocuments());

        case 20:
          totalCategories = _context.sent;
          _context.next = 23;
          return regeneratorRuntime.awrap(Event.countDocuments({
            date: {
              $gte: today
            }
          }));

        case 23:
          upcomingEvents = _context.sent;
          _context.next = 26;
          return regeneratorRuntime.awrap(Event.countDocuments({
            date: {
              $lt: today
            }
          }));

        case 26:
          pastEvents = _context.sent;
          _context.next = 29;
          return regeneratorRuntime.awrap(Event.find().sort({
            createdAt: -1
          }).limit(5).populate("type").populate("category"));

        case 29:
          recentEvents = _context.sent;
          res.status(200).json({
            totalUsers: totalUsers,
            totalEvents: totalEvents,
            totalGuests: totalGuests,
            totalInvites: totalInvites,
            totalTypes: totalTypes,
            totalCategories: totalCategories,
            upcomingEvents: upcomingEvents,
            pastEvents: pastEvents,
            recentEvents: recentEvents
          });
          _context.next = 37;
          break;

        case 33:
          _context.prev = 33;
          _context.t0 = _context["catch"](0);
          console.log(_context.t0);
          res.status(500).json({
            message: "Internal Server Error"
          });

        case 37:
        case "end":
          return _context.stop();
      }
    }
  }, null, null, [[0, 33]]);
}

module.exports = {
  getDashboardStats: getDashboardStats
};