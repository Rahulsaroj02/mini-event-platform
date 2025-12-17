// server/models/RSVP.js

const mongoose = require("mongoose");

const RSVPSchema = new mongoose.Schema(
  {
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },

  { timestamps: true }
);

// Ensure same user cannot RSVP twice:
RSVPSchema.index({ event: 1, user: 1 }, { unique: true });

module.exports = mongoose.model("RSVP", RSVPSchema);
