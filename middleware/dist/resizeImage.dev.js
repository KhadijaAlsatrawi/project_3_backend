"use strict";

var sharp = require("sharp");

var path = require("path");

var fs = require("fs");

var _require = require("crypto"),
    randomUUID = _require.randomUUID;

function resizeImage(req, res, next) {
  var filename, uploadFolder;
  return regeneratorRuntime.async(function resizeImage$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          if (req.file) {
            _context.next = 2;
            break;
          }

          return _context.abrupt("return", next());

        case 2:
          filename = "".concat(randomUUID(), ".jpeg");
          uploadFolder = path.join(__dirname, "../uploads");
          fs.mkdirSync(uploadFolder, {
            recursive: true
          });
          _context.prev = 5;
          _context.next = 8;
          return regeneratorRuntime.awrap(sharp(req.file.buffer).rotate().resize({
            width: 800,
            height: 800,
            fit: "inside",
            withoutEnlargement: true
          }).jpeg({
            quality: 80
          }).toFile(path.join(uploadFolder, filename)));

        case 8:
          _context.next = 14;
          break;

        case 10:
          _context.prev = 10;
          _context.t0 = _context["catch"](5);
          console.log(_context.t0);
          return _context.abrupt("return", res.status(400).json({
            message: "Could not process image"
          }));

        case 14:
          req.imagePath = "/uploads/".concat(filename);
          next();

        case 16:
        case "end":
          return _context.stop();
      }
    }
  }, null, null, [[5, 10]]);
}

module.exports = resizeImage;