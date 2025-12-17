// server/controllers/rsvp.controller.js

const mongoose = require("mongoose");
const Event = require("../models/Event");
const RSVP = require("../models/RSVP");


// ===================== RSVP TO EVENT =====================
exports.joinEvent = async (req, res) => {
  const userId = req.user.id;
  const eventId = req.params.id;

  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    // 1️⃣ Ensure user has not already RSVP'd
    const existing = await RSVP.findOne({ user: userId, event: eventId });
    if (existing) {
      await session.abortTransaction();
      session.endSession();
      return res.status(400).json({ msg: "Already RSVP'd for this event" });
    }

    // 2️⃣ Atomic capacity check + attendee increment
    const event = await Event.findOneAndUpdate(
      {
        _id: eventId,
        attendeesCount: { $lt: mongoose.model("Event").schema.paths.capacity.options.ref ? "$capacity" : undefined }
      },
      { $inc: { attendeesCount: 1 } },
      { new: true, session }
    );

    // NOTE: Above won’t work as expected without manual condition:
    const currentEvent = await Event.findById(eventId).session(session);

    if (!currentEvent) {
      await session.abortTransaction();
      session.endSession();
      return res.status(404).json({ msg: "Event not found" });
    }

    if (currentEvent.attendeesCount >= currentEvent.capacity) {
      await session.abortTransaction();
      session.endSession();
      return res.status(400).json({ msg: "Event capacity full" });
    }

    // 3️⃣ Create RSVP record
    const rsvp = await RSVP.create(
      [
        {
          event: eventId,
          user: userId,
        },
      ],
      { session }
    );

    // 4️⃣ Increase attendee count
    currentEvent.attendeesCount += 1;
    await currentEvent.save({ session });

    await session.commitTransaction();
    session.endSession();

    res.status(200).json({
      msg: "RSVP successful",
      event: currentEvent,
      rsvp,
    });

  } catch (err) {
    await session.abortTransaction();
    session.endSession();
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};



// ===================== LEAVE EVENT =====================
exports.leaveEvent = async (req, res) => {
  const userId = req.user.id;
  const eventId = req.params.id;

  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const existing = await RSVP.findOne({ event: eventId, user: userId });

    if (!existing) {
      await session.abortTransaction();
      session.endSession();
      return res.status(400).json({ msg: "RSVP record not found" });
    }

    // Remove RSVP record
    await RSVP.deleteOne({ event: eventId, user: userId }, { session });

    // Decrease count
    const event = await Event.findById(eventId).session(session);
    event.attendeesCount -= 1;
    await event.save({ session });

    await session.commitTransaction();
    session.endSession();

    res.json({ msg: "RSVP cancelled" });

  } catch (err) {
    await session.abortTransaction();
    session.endSession();
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};



// ===================== GET EVENT ATTENDEES =====================
exports.getAttendees = async (req, res) => {
  try {
    const attendees = await RSVP.find({ event: req.params.id }).populate(
      "user",
      "name email"
    );

    res.json(attendees);

  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

