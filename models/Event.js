const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    date: {
      type: Date,
      required: true,
    },

    time: {
      type: String,
      match: /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/,
      requires: true
    },

    location: {
      type: String,
      required: true,
    },

    latitude: {
      type: Number,
      min: -90,
      max: 90
    },
    longitude: {
      type: Number,
      min: -180,
      max: 180
    },

    description: {
      type: String,
      trim: true,
    },
    eventImage: {
      type: String,
      trim: true,
    },
    numberOfAttendees: {
      type: Number,
      required: true,

    },
    type: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Type',
      required: true,

    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: true,

    },

    guests: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Guest',

    }],

    attendees: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      
    }],

    creator: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',

    },  
    eventImage: {
      type: String,
      default: ""
    },  
  },
  { timestamps: true },
);



const Event = mongoose.model("Event", eventSchema);

module.exports = Event;