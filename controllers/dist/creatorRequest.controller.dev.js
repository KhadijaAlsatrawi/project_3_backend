"use strict";

var User = require("../models/User");

var Role = require("../models/Role");

function requestCreator(req, res) {
  var userRole, updatedUser;
  return regeneratorRuntime.async(function requestCreator$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          _context.prev = 0;
          _context.next = 3;
          return regeneratorRuntime.awrap(Role.findOne({
            name: "user"
          }));

        case 3:
          userRole = _context.sent;

          if (userRole) {
            _context.next = 6;
            break;
          }

          return _context.abrupt("return", res.status(500).json({
            message: "User role not found"
          }));

        case 6:
          _context.next = 8;
          return regeneratorRuntime.awrap(User.findOneAndUpdate({
            _id: req.user._id,
            role: userRole._id,
            $or: [{
              creatorRequest: {
                $in: ["none", "rejected"]
              }
            }, {
              creatorRequest: {
                $exists: false
              }
            }]
          }, {
            creatorRequest: "pending"
          }, {
            returnDocument: "after",
            runValidators: true
          }).select("-hashedPassword"));

        case 8:
          updatedUser = _context.sent;

          if (updatedUser) {
            _context.next = 11;
            break;
          }

          return _context.abrupt("return", res.status(400).json({
            message: "You can't submit another request"
          }));

        case 11:
          res.status(200).json(updatedUser);
          _context.next = 18;
          break;

        case 14:
          _context.prev = 14;
          _context.t0 = _context["catch"](0);
          console.log(_context.t0);
          res.status(500).json({
            message: "Internal Server Error"
          });

        case 18:
        case "end":
          return _context.stop();
      }
    }
  }, null, null, [[0, 14]]);
}

function getCreatorRequests(req, res) {
  var requests;
  return regeneratorRuntime.async(function getCreatorRequests$(_context2) {
    while (1) {
      switch (_context2.prev = _context2.next) {
        case 0:
          _context2.prev = 0;
          _context2.next = 3;
          return regeneratorRuntime.awrap(User.find({
            creatorRequest: "pending"
          }).select("fullName email role creatorRequest").populate("role"));

        case 3:
          requests = _context2.sent;
          res.status(200).json(requests);
          _context2.next = 11;
          break;

        case 7:
          _context2.prev = 7;
          _context2.t0 = _context2["catch"](0);
          console.log(_context2.t0);
          res.status(500).json({
            message: "Internal Server Error"
          });

        case 11:
        case "end":
          return _context2.stop();
      }
    }
  }, null, null, [[0, 7]]);
}

function acceptCreatorRequest(req, res) {
  var userRole, creatorRole, updatedUser;
  return regeneratorRuntime.async(function acceptCreatorRequest$(_context3) {
    while (1) {
      switch (_context3.prev = _context3.next) {
        case 0:
          _context3.prev = 0;
          _context3.next = 3;
          return regeneratorRuntime.awrap(Role.findOne({
            name: "user"
          }));

        case 3:
          userRole = _context3.sent;
          _context3.next = 6;
          return regeneratorRuntime.awrap(Role.findOne({
            name: "creator"
          }));

        case 6:
          creatorRole = _context3.sent;

          if (!(!userRole || !creatorRole)) {
            _context3.next = 9;
            break;
          }

          return _context3.abrupt("return", res.status(500).json({
            message: "Required role not found"
          }));

        case 9:
          _context3.next = 11;
          return regeneratorRuntime.awrap(User.findOneAndUpdate({
            _id: req.params.userId,
            creatorRequest: "pending",
            role: userRole._id
          }, {
            role: creatorRole._id,
            creatorRequest: "accepted"
          }, {
            returnDocument: "after",
            runValidators: true
          }).select("-hashedPassword"));

        case 11:
          updatedUser = _context3.sent;

          if (updatedUser) {
            _context3.next = 14;
            break;
          }

          return _context3.abrupt("return", res.status(404).json({
            message: "Pending request not found"
          }));

        case 14:
          res.status(200).json(updatedUser);
          _context3.next = 21;
          break;

        case 17:
          _context3.prev = 17;
          _context3.t0 = _context3["catch"](0);
          console.log(_context3.t0);
          res.status(500).json({
            message: "Internal Server Error"
          });

        case 21:
        case "end":
          return _context3.stop();
      }
    }
  }, null, null, [[0, 17]]);
}

function rejectCreatorRequest(req, res) {
  var userRole, updatedUser;
  return regeneratorRuntime.async(function rejectCreatorRequest$(_context4) {
    while (1) {
      switch (_context4.prev = _context4.next) {
        case 0:
          _context4.prev = 0;
          _context4.next = 3;
          return regeneratorRuntime.awrap(Role.findOne({
            name: "user"
          }));

        case 3:
          userRole = _context4.sent;

          if (userRole) {
            _context4.next = 6;
            break;
          }

          return _context4.abrupt("return", res.status(500).json({
            message: "User role not found"
          }));

        case 6:
          _context4.next = 8;
          return regeneratorRuntime.awrap(User.findOneAndUpdate({
            _id: req.params.userId,
            creatorRequest: "pending",
            role: userRole._id
          }, {
            creatorRequest: "rejected"
          }, {
            returnDocument: "after",
            runValidators: true
          }).select("-hashedPassword"));

        case 8:
          updatedUser = _context4.sent;

          if (updatedUser) {
            _context4.next = 11;
            break;
          }

          return _context4.abrupt("return", res.status(404).json({
            message: "Pending request not found"
          }));

        case 11:
          res.status(200).json(updatedUser);
          _context4.next = 18;
          break;

        case 14:
          _context4.prev = 14;
          _context4.t0 = _context4["catch"](0);
          console.log(_context4.t0);
          res.status(500).json({
            message: "Internal Server Error"
          });

        case 18:
        case "end":
          return _context4.stop();
      }
    }
  }, null, null, [[0, 14]]);
}

module.exports = {
  requestCreator: requestCreator,
  getCreatorRequests: getCreatorRequests,
  acceptCreatorRequest: acceptCreatorRequest,
  rejectCreatorRequest: rejectCreatorRequest
};