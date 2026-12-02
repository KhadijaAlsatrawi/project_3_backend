"use strict";

var Guest = require('../models/Guest');

function createOneGuest(req, res) {
  var _req$body, fullName, email, phoneNumber, createdGuest;

  return regeneratorRuntime.async(function createOneGuest$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          _context.prev = 0;

          if (!(!req.user.role === 'creator')) {
            _context.next = 3;
            break;
          }

          return _context.abrupt("return", res.status(401).json({
            message: 'Unauthorized'
          }));

        case 3:
          _req$body = req.body, fullName = _req$body.fullName, email = _req$body.email, phoneNumber = _req$body.phoneNumber;
          _context.next = 6;
          return regeneratorRuntime.awrap(Guest.create({
            fullName: fullName,
            email: email,
            phoneNumber: phoneNumber,
            profileImage: req.imagePath,
            creator: req.user._id
          }));

        case 6:
          createdGuest = _context.sent;
          res.status(201).json(createdGuest);
          _context.next = 16;
          break;

        case 10:
          _context.prev = 10;
          _context.t0 = _context["catch"](0);
          console.log(_context.t0);

          if (!(_context.t0.name === "ValidationError")) {
            _context.next = 15;
            break;
          }

          return _context.abrupt("return", res.status(400).json({
            message: _context.t0.message
          }));

        case 15:
          return _context.abrupt("return", res.status(500).json({
            message: "Internal Server Error"
          }));

        case 16:
        case "end":
          return _context.stop();
      }
    }
  }, null, null, [[0, 10]]);
}

function getAllGuest(req, res) {
  var allGuests;
  return regeneratorRuntime.async(function getAllGuest$(_context2) {
    while (1) {
      switch (_context2.prev = _context2.next) {
        case 0:
          _context2.prev = 0;
          _context2.next = 3;
          return regeneratorRuntime.awrap(Guest.find({
            creator: req.user._id
          }));

        case 3:
          allGuests = _context2.sent;
          res.status(200).json(allGuests);
          _context2.next = 11;
          break;

        case 7:
          _context2.prev = 7;
          _context2.t0 = _context2["catch"](0);
          console.log(_context2.t0);
          return _context2.abrupt("return", res.status(500).json({
            message: 'Internal Server Error'
          }));

        case 11:
        case "end":
          return _context2.stop();
      }
    }
  }, null, null, [[0, 7]]);
}

function getOneGuest(req, res) {
  var foundGuest;
  return regeneratorRuntime.async(function getOneGuest$(_context3) {
    while (1) {
      switch (_context3.prev = _context3.next) {
        case 0:
          _context3.prev = 0;
          _context3.next = 3;
          return regeneratorRuntime.awrap(Guest.findById(req.params.guestId));

        case 3:
          foundGuest = _context3.sent;

          if (foundGuest) {
            _context3.next = 6;
            break;
          }

          return _context3.abrupt("return", res.status(404).json({
            message: 'Guest not found'
          }));

        case 6:
          res.status(200).json(foundGuest);
          _context3.next = 13;
          break;

        case 9:
          _context3.prev = 9;
          _context3.t0 = _context3["catch"](0);
          console.log(_context3.t0);
          return _context3.abrupt("return", res.status(500).json({
            message: 'Internal Server Error'
          }));

        case 13:
        case "end":
          return _context3.stop();
      }
    }
  }, null, null, [[0, 9]]);
}

function updateOneGuest(req, res) {
  var foundGuest, _req$body2, fullName, email, phoneNumber, updatedGuest;

  return regeneratorRuntime.async(function updateOneGuest$(_context4) {
    while (1) {
      switch (_context4.prev = _context4.next) {
        case 0:
          _context4.prev = 0;
          _context4.next = 3;
          return regeneratorRuntime.awrap(Guest.findById(req.params.guestId));

        case 3:
          foundGuest = _context4.sent;

          if (foundGuest) {
            _context4.next = 6;
            break;
          }

          return _context4.abrupt("return", res.status(404).json({
            message: 'Guest not found'
          }));

        case 6:
          if (foundGuest.creator.equals(req.user._id)) {
            _context4.next = 8;
            break;
          }

          return _context4.abrupt("return", res.status(403).json({
            message: 'Cannot update this guest'
          }));

        case 8:
          _req$body2 = req.body, fullName = _req$body2.fullName, email = _req$body2.email, phoneNumber = _req$body2.phoneNumber;
          _context4.next = 11;
          return regeneratorRuntime.awrap(Guest.findByIdAndUpdate(req.params.guestId, {
            fullName: fullName,
            email: email,
            phoneNumber: phoneNumber,
            profileImage: req.imagePath || foundGuest.profileImage
          }, {
            returnDocument: 'after',
            runValidators: true
          }));

        case 11:
          updatedGuest = _context4.sent;
          res.status(200).json(updatedGuest);
          _context4.next = 21;
          break;

        case 15:
          _context4.prev = 15;
          _context4.t0 = _context4["catch"](0);
          console.log(_context4.t0);

          if (!(_context4.t0.name === "ValidationError")) {
            _context4.next = 20;
            break;
          }

          return _context4.abrupt("return", res.status(400).json({
            message: _context4.t0.message
          }));

        case 20:
          return _context4.abrupt("return", res.status(500).json({
            message: "Internal Server Error"
          }));

        case 21:
        case "end":
          return _context4.stop();
      }
    }
  }, null, null, [[0, 15]]);
}

function deleteOneGuest(req, res) {
  var foundGuest;
  return regeneratorRuntime.async(function deleteOneGuest$(_context5) {
    while (1) {
      switch (_context5.prev = _context5.next) {
        case 0:
          _context5.prev = 0;
          _context5.next = 3;
          return regeneratorRuntime.awrap(Guest.findById(req.params.guestId));

        case 3:
          foundGuest = _context5.sent;

          if (foundGuest) {
            _context5.next = 6;
            break;
          }

          return _context5.abrupt("return", res.status(404).json({
            message: 'Guest not found'
          }));

        case 6:
          if (foundGuest.creator.equals(req.user._id)) {
            _context5.next = 8;
            break;
          }

          return _context5.abrupt("return", res.status(403).json({
            message: 'Cannot delete this guest'
          }));

        case 8:
          _context5.next = 10;
          return regeneratorRuntime.awrap(Guest.findByIdAndDelete(req.params.guestId));

        case 10:
          res.sendStatus(204);
          _context5.next = 17;
          break;

        case 13:
          _context5.prev = 13;
          _context5.t0 = _context5["catch"](0);
          console.log(_context5.t0);
          return _context5.abrupt("return", res.status(500).json({
            message: 'Internal Server Error'
          }));

        case 17:
        case "end":
          return _context5.stop();
      }
    }
  }, null, null, [[0, 13]]);
}

module.exports = {
  createOneGuest: createOneGuest,
  getAllGuest: getAllGuest,
  getOneGuest: getOneGuest,
  updateOneGuest: updateOneGuest,
  deleteOneGuest: deleteOneGuest
};