"use strict";

var User = require("../models/User");

function requestCreator(req, res) {
  var updatedUser;
  return regeneratorRuntime.async(function requestCreator$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          _context.prev = 0;
          _context.next = 3;
          return regeneratorRuntime.awrap(User.findOneAndUpdate({
            // which user should we update
            _id: req.user._id,
            role: "user",
            creatorRequest: {
              $in: ["none", "rejected"]
            }
          }, // update to pending
          {
            creatorRequest: "pending"
          }, // return updated document
          {
            returnDocument: "after"
          } // excludes the password
          ).select("-password"));

        case 3:
          updatedUser = _context.sent;

          if (updatedUser) {
            _context.next = 6;
            break;
          }

          return _context.abrupt("return", res.status(400).json({
            message: "You can't submit another request"
          }));

        case 6:
          res.status(200).json(updatedUser);
          _context.next = 13;
          break;

        case 9:
          _context.prev = 9;
          _context.t0 = _context["catch"](0);
          console.log(_context.t0);
          res.status(500).json({
            message: "Internal Server Error"
          });

        case 13:
        case "end":
          return _context.stop();
      }
    }
  }, null, null, [[0, 9]]);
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
          }).select("username email role creatorRequest"));

        case 3:
          requests = _context2.sent;
          res.status(300).json(requests);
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
  var updatedUser;
  return regeneratorRuntime.async(function acceptCreatorRequest$(_context3) {
    while (1) {
      switch (_context3.prev = _context3.next) {
        case 0:
          _context3.prev = 0;
          _context3.next = 3;
          return regeneratorRuntime.awrap(User.findOneAndUpdate({
            _id: req.params.userId,
            creatorRequest: "pending",
            role: "user"
          }, {
            role: "creator",
            creatorRequest: "accepted"
          }, {
            returnDocument: "after"
          }).select("-password"));

        case 3:
          updatedUser = _context3.sent;

          if (updatedUser) {
            _context3.next = 6;
            break;
          }

          return _context3.abrupt("return", res.status(404).json({
            message: "Pending request not found"
          }));

        case 6:
          res.status(200).json(updatedUser);
          _context3.next = 13;
          break;

        case 9:
          _context3.prev = 9;
          _context3.t0 = _context3["catch"](0);
          console.log(_context3.t0);
          res.status(500).json({
            message: "Internal Server Error"
          });

        case 13:
        case "end":
          return _context3.stop();
      }
    }
  }, null, null, [[0, 9]]);
}

function rejectCreatorRequest(req, res) {
  var updatedUser;
  return regeneratorRuntime.async(function rejectCreatorRequest$(_context4) {
    while (1) {
      switch (_context4.prev = _context4.next) {
        case 0:
          _context4.prev = 0;
          _context4.next = 3;
          return regeneratorRuntime.awrap(User.findOneAndUpdate({
            _id: req.params.userId,
            creatorRequest: "pending",
            role: "user"
          }, {
            creatorRequest: "rejected"
          }, {
            returnDocument: "after"
          }).select("-password"));

        case 3:
          updatedUser = _context4.sent;

          if (updatedUser) {
            _context4.next = 6;
            break;
          }

          return _context4.abrupt("return", res.status(404).json({
            message: "Pending request not found"
          }));

        case 6:
          res.status(200).json(updatedUser);
          _context4.next = 13;
          break;

        case 9:
          _context4.prev = 9;
          _context4.t0 = _context4["catch"](0);
          console.log(_context4.t0);
          res.status(500).json({
            message: "Internal Server Error"
          });

        case 13:
        case "end":
          return _context4.stop();
      }
    }
  }, null, null, [[0, 9]]);
}

module.exports = {
  requestCreator: requestCreator,
  getCreatorRequests: getCreatorRequests,
  acceptCreatorRequest: acceptCreatorRequest,
  rejectCreatorRequest: rejectCreatorRequest
};