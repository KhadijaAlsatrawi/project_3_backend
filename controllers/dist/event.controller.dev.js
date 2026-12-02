"use strict";

var Event = require("../models/Event");

var Type = require("../models/Type");

var Category = require("../models/Category");

var Invite = require("../models/Invite");

var Guest = require("../models/Guest");

var _require = require('nanoid'),
    customAlphabet = _require.customAlphabet;

var timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;

function createOneEvent(req, res) {
  var validTime, newEvent;
  return regeneratorRuntime.async(function createOneEvent$(_context) {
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
          validTime = req.body.time.match(timeRegex);

          if (validTime) {
            _context.next = 6;
            break;
          }

          return _context.abrupt("return", res.status(400).json({
            message: 'Invalid time format'
          }));

        case 6:
          _context.next = 8;
          return regeneratorRuntime.awrap(Event.create({
            name: req.body.name,
            date: req.body.date,
            time: req.body.time,
            location: req.body.location,
            latitude: req.body.latitude,
            longitude: req.body.longitude,
            description: req.body.description,
            numberOfAttendees: req.body.numberOfAttendees,
            type: req.body.type,
            category: req.body.category,
            guests: req.body.guests,
            creator: req.user._id,
            eventImage: req.imagePath
          }));

        case 8:
          newEvent = _context.sent;
          res.status(201).json(newEvent);
          _context.next = 18;
          break;

        case 12:
          _context.prev = 12;
          _context.t0 = _context["catch"](0);

          if (!(_context.t0.name === 'ValidationError')) {
            _context.next = 16;
            break;
          }

          return _context.abrupt("return", res.status(400).json({
            message: _context.t0.message
          }));

        case 16:
          console.log(_context.t0);
          res.status(500).json({
            message: 'Internal Server Error'
          });

        case 18:
        case "end":
          return _context.stop();
      }
    }
  }, null, null, [[0, 12]]);
}

function getAllEvents(req, res) {
  var allEvents;
  return regeneratorRuntime.async(function getAllEvents$(_context2) {
    while (1) {
      switch (_context2.prev = _context2.next) {
        case 0:
          _context2.prev = 0;
          _context2.next = 3;
          return regeneratorRuntime.awrap(Event.find().populate('type').populate('category').populate('guests'));

        case 3:
          allEvents = _context2.sent;
          res.status(200).json(allEvents);
          _context2.next = 11;
          break;

        case 7:
          _context2.prev = 7;
          _context2.t0 = _context2["catch"](0);
          console.log(_context2.t0);
          res.status(500).json({
            message: 'Internal Server Error'
          });

        case 11:
        case "end":
          return _context2.stop();
      }
    }
  }, null, null, [[0, 7]]);
}

function getMyEvents(req, res) {
  var MyEvents;
  return regeneratorRuntime.async(function getMyEvents$(_context3) {
    while (1) {
      switch (_context3.prev = _context3.next) {
        case 0:
          _context3.prev = 0;
          _context3.next = 3;
          return regeneratorRuntime.awrap(Event.find({
            creator: req.user._id
          }).populate('type').populate('category'));

        case 3:
          MyEvents = _context3.sent;
          res.status(200).json(MyEvents);
          _context3.next = 11;
          break;

        case 7:
          _context3.prev = 7;
          _context3.t0 = _context3["catch"](0);
          console.log(_context3.t0);
          res.status(500).json({
            message: 'Internal Server Error'
          });

        case 11:
        case "end":
          return _context3.stop();
      }
    }
  }, null, null, [[0, 7]]);
}

function getOneEvent(req, res) {
  var oneEvent;
  return regeneratorRuntime.async(function getOneEvent$(_context4) {
    while (1) {
      switch (_context4.prev = _context4.next) {
        case 0:
          _context4.prev = 0;
          _context4.next = 3;
          return regeneratorRuntime.awrap(Event.findById(req.params.eventId).populate('type').populate('category').populate('guests'));

        case 3:
          oneEvent = _context4.sent;

          if (oneEvent) {
            _context4.next = 6;
            break;
          }

          return _context4.abrupt("return", res.status(404).json({
            message: 'Event not found'
          }));

        case 6:
          res.status(200).json(oneEvent);
          _context4.next = 13;
          break;

        case 9:
          _context4.prev = 9;
          _context4.t0 = _context4["catch"](0);
          console.log(_context4.t0);
          res.status(500).json({
            message: 'Internal Server Error'
          });

        case 13:
        case "end":
          return _context4.stop();
      }
    }
  }, null, null, [[0, 9]]);
}

function updateOneEvent(req, res) {
  var oneEvent, validTime, updateEvent;
  return regeneratorRuntime.async(function updateOneEvent$(_context5) {
    while (1) {
      switch (_context5.prev = _context5.next) {
        case 0:
          _context5.prev = 0;
          _context5.next = 3;
          return regeneratorRuntime.awrap(Event.findById(req.params.eventId).populate('type').populate('category').populate('guests'));

        case 3:
          oneEvent = _context5.sent;

          if (oneEvent) {
            _context5.next = 6;
            break;
          }

          return _context5.abrupt("return", res.status(404).json({
            message: 'Event not found'
          }));

        case 6:
          if (oneEvent.creator.equals(req.user._id)) {
            _context5.next = 8;
            break;
          }

          return _context5.abrupt("return", res.status(403).json({
            message: 'Cannot Update This Event'
          }));

        case 8:
          validTime = req.body.time.match(timeRegex);

          if (validTime) {
            _context5.next = 11;
            break;
          }

          return _context5.abrupt("return", res.status(400).json({
            message: 'Invalid time format'
          }));

        case 11:
          _context5.next = 13;
          return regeneratorRuntime.awrap(Event.findByIdAndUpdate(req.params.eventId, {
            name: req.body.name,
            date: req.body.date,
            time: req.body.time,
            location: req.body.location,
            description: req.body.description,
            numberOfAttendees: req.body.numberOfAttendees,
            type: req.body.type,
            category: req.body.category,
            guests: req.body.guests,
            creator: req.user._id
          }, {
            returnDocument: 'after',
            runValidators: true
          }));

        case 13:
          updateEvent = _context5.sent;
          res.status(200).json(updateEvent);
          _context5.next = 23;
          break;

        case 17:
          _context5.prev = 17;
          _context5.t0 = _context5["catch"](0);
          console.log(_context5.t0);

          if (!(_context5.t0.name === "ValidationError")) {
            _context5.next = 22;
            break;
          }

          return _context5.abrupt("return", res.status(400).json({
            message: _context5.t0.message
          }));

        case 22:
          return _context5.abrupt("return", res.status(500).json({
            message: "Internal Server Error"
          }));

        case 23:
        case "end":
          return _context5.stop();
      }
    }
  }, null, null, [[0, 17]]);
}

function deleteOneEvent(req, res) {
  var foundEvent;
  return regeneratorRuntime.async(function deleteOneEvent$(_context6) {
    while (1) {
      switch (_context6.prev = _context6.next) {
        case 0:
          _context6.prev = 0;
          _context6.next = 3;
          return regeneratorRuntime.awrap(Event.findById(req.params.eventId));

        case 3:
          foundEvent = _context6.sent;

          if (foundEvent) {
            _context6.next = 6;
            break;
          }

          return _context6.abrupt("return", res.status(404).json({
            message: 'Event not found'
          }));

        case 6:
          if (foundEvent.creator.equals(req.user._id)) {
            _context6.next = 8;
            break;
          }

          return _context6.abrupt("return", res.status(403).json({
            message: 'Cannot delete this event'
          }));

        case 8:
          _context6.next = 10;
          return regeneratorRuntime.awrap(Event.findByIdAndDelete(req.params.eventId));

        case 10:
          res.status(204).send();
          _context6.next = 17;
          break;

        case 13:
          _context6.prev = 13;
          _context6.t0 = _context6["catch"](0);
          console.log(_context6.t0);
          return _context6.abrupt("return", res.status(500).json({
            message: 'Internal Server Error'
          }));

        case 17:
        case "end":
          return _context6.stop();
      }
    }
  }, null, null, [[0, 13]]);
}

function getAllTypes(req, res) {
  var allTypes;
  return regeneratorRuntime.async(function getAllTypes$(_context7) {
    while (1) {
      switch (_context7.prev = _context7.next) {
        case 0:
          _context7.prev = 0;
          _context7.next = 3;
          return regeneratorRuntime.awrap(Type.find());

        case 3:
          allTypes = _context7.sent;
          res.status(200).json(allTypes);
          _context7.next = 11;
          break;

        case 7:
          _context7.prev = 7;
          _context7.t0 = _context7["catch"](0);
          console.log(_context7.t0);
          return _context7.abrupt("return", res.status(500).json({
            message: 'Internal Server Error'
          }));

        case 11:
        case "end":
          return _context7.stop();
      }
    }
  }, null, null, [[0, 7]]);
}

function getAllCategories(req, res) {
  var allCategory;
  return regeneratorRuntime.async(function getAllCategories$(_context8) {
    while (1) {
      switch (_context8.prev = _context8.next) {
        case 0:
          _context8.prev = 0;
          _context8.next = 3;
          return regeneratorRuntime.awrap(Category.find());

        case 3:
          allCategory = _context8.sent;
          res.status(200).json(allCategory);
          _context8.next = 11;
          break;

        case 7:
          _context8.prev = 7;
          _context8.t0 = _context8["catch"](0);
          console.log(_context8.t0);
          return _context8.abrupt("return", res.status(500).json({
            message: 'Internal Server Error'
          }));

        case 11:
        case "end":
          return _context8.stop();
      }
    }
  }, null, null, [[0, 7]]);
}

function addGuest(req, res) {
  var foundEvent, _iteratorNormalCompletion, _didIteratorError, _iteratorError, _iterator, _step, oneGuest, updatedEvent;

  return regeneratorRuntime.async(function addGuest$(_context9) {
    while (1) {
      switch (_context9.prev = _context9.next) {
        case 0:
          _context9.prev = 0;
          _context9.next = 3;
          return regeneratorRuntime.awrap(Event.findById(req.params.eventId));

        case 3:
          foundEvent = _context9.sent;

          if (foundEvent) {
            _context9.next = 6;
            break;
          }

          return _context9.abrupt("return", res.status(404).json({
            message: 'Event not found'
          }));

        case 6:
          if (foundEvent.creator.equals(req.user._id)) {
            _context9.next = 8;
            break;
          }

          return _context9.abrupt("return", res.status(403).json({
            message: 'Cannot update this event'
          }));

        case 8:
          _iteratorNormalCompletion = true;
          _didIteratorError = false;
          _iteratorError = undefined;
          _context9.prev = 11;
          _iterator = foundEvent.guests[Symbol.iterator]();

        case 13:
          if (_iteratorNormalCompletion = (_step = _iterator.next()).done) {
            _context9.next = 20;
            break;
          }

          oneGuest = _step.value;

          if (!oneGuest.equals(req.body.guestId)) {
            _context9.next = 17;
            break;
          }

          return _context9.abrupt("return", res.status(409).json({
            message: 'Guest is already added'
          }));

        case 17:
          _iteratorNormalCompletion = true;
          _context9.next = 13;
          break;

        case 20:
          _context9.next = 26;
          break;

        case 22:
          _context9.prev = 22;
          _context9.t0 = _context9["catch"](11);
          _didIteratorError = true;
          _iteratorError = _context9.t0;

        case 26:
          _context9.prev = 26;
          _context9.prev = 27;

          if (!_iteratorNormalCompletion && _iterator["return"] != null) {
            _iterator["return"]();
          }

        case 29:
          _context9.prev = 29;

          if (!_didIteratorError) {
            _context9.next = 32;
            break;
          }

          throw _iteratorError;

        case 32:
          return _context9.finish(29);

        case 33:
          return _context9.finish(26);

        case 34:
          _context9.next = 36;
          return regeneratorRuntime.awrap(Event.findByIdAndUpdate(req.params.eventId, {
            $push: {
              guests: req.body.guestId
            }
          }, {
            returnDocument: 'after',
            runValidators: true
          }));

        case 36:
          updatedEvent = _context9.sent;
          res.status(200).json(updatedEvent);
          _context9.next = 44;
          break;

        case 40:
          _context9.prev = 40;
          _context9.t1 = _context9["catch"](0);
          console.log(_context9.t1);
          return _context9.abrupt("return", res.status(500).json({
            message: 'Internal Server Error'
          }));

        case 44:
        case "end":
          return _context9.stop();
      }
    }
  }, null, null, [[0, 40], [11, 22, 26, 34], [27,, 29, 33]]);
}

function removeGuest(req, res) {
  var foundEvent, _iteratorNormalCompletion2, _didIteratorError2, _iteratorError2, _iterator2, _step2, oneGuest, updatedEvent;

  return regeneratorRuntime.async(function removeGuest$(_context10) {
    while (1) {
      switch (_context10.prev = _context10.next) {
        case 0:
          _context10.prev = 0;
          _context10.next = 3;
          return regeneratorRuntime.awrap(Event.findById(req.params.eventId).populate('type').populate('category').populate('guests').populate('attendees'));

        case 3:
          foundEvent = _context10.sent;

          if (foundEvent) {
            _context10.next = 6;
            break;
          }

          return _context10.abrupt("return", res.status(404).json({
            message: 'Event not found'
          }));

        case 6:
          if (foundEvent.creator.equals(req.user._id)) {
            _context10.next = 8;
            break;
          }

          return _context10.abrupt("return", res.status(403).json({
            message: 'Cannot update this event'
          }));

        case 8:
          _iteratorNormalCompletion2 = true;
          _didIteratorError2 = false;
          _iteratorError2 = undefined;
          _context10.prev = 11;
          _iterator2 = foundEvent.guests[Symbol.iterator]();

        case 13:
          if (_iteratorNormalCompletion2 = (_step2 = _iterator2.next()).done) {
            _context10.next = 20;
            break;
          }

          oneGuest = _step2.value;

          if (!(!oneGuest === req.params.guestId)) {
            _context10.next = 17;
            break;
          }

          return _context10.abrupt("return", res.status(409).json({
            message: 'Guest is not added'
          }));

        case 17:
          _iteratorNormalCompletion2 = true;
          _context10.next = 13;
          break;

        case 20:
          _context10.next = 26;
          break;

        case 22:
          _context10.prev = 22;
          _context10.t0 = _context10["catch"](11);
          _didIteratorError2 = true;
          _iteratorError2 = _context10.t0;

        case 26:
          _context10.prev = 26;
          _context10.prev = 27;

          if (!_iteratorNormalCompletion2 && _iterator2["return"] != null) {
            _iterator2["return"]();
          }

        case 29:
          _context10.prev = 29;

          if (!_didIteratorError2) {
            _context10.next = 32;
            break;
          }

          throw _iteratorError2;

        case 32:
          return _context10.finish(29);

        case 33:
          return _context10.finish(26);

        case 34:
          _context10.next = 36;
          return regeneratorRuntime.awrap(Event.findByIdAndUpdate(req.params.eventId, {
            $pull: {
              guests: req.params.guestId
            }
          }, {
            returnDocument: 'after',
            runValidators: true
          }));

        case 36:
          updatedEvent = _context10.sent;
          res.status(200).json(updatedEvent);
          _context10.next = 44;
          break;

        case 40:
          _context10.prev = 40;
          _context10.t1 = _context10["catch"](0);
          console.log(_context10.t1);
          return _context10.abrupt("return", res.status(500).json({
            message: 'Internal Server Error'
          }));

        case 44:
        case "end":
          return _context10.stop();
      }
    }
  }, null, null, [[0, 40], [11, 22, 26, 34], [27,, 29, 33]]);
}

module.exports = {
  getAllEvents: getAllEvents,
  getMyEvents: getMyEvents,
  getOneEvent: getOneEvent,
  createOneEvent: createOneEvent,
  updateOneEvent: updateOneEvent,
  deleteOneEvent: deleteOneEvent,
  getAllTypes: getAllTypes,
  getAllCategories: getAllCategories,
  addGuest: addGuest,
  removeGuest: removeGuest
};