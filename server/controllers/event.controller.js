// server/controllers/event.controller.js

const Event = require("../models/Event");

// ===================== CREATE EVENT =====================
exports.createEvent = async (req, res) => {
  try {
    const { title, description, dateTime, location, capacity } = req.body;

    if (!title || !description || !dateTime || !location || !capacity) {
      return res
        .status(400)
        .json({ msg: "All fields are required to create an event" });
    }

    const imageUrl = req.file ? req.file.path : null;

    const event = await Event.create({
      title,
      description,
      dateTime,
      location,
      capacity,
      image: imageUrl,
      createdBy: req.user.id,
    });

    res.status(201).json({ msg: "Event created", event });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};


// ===================== GET ALL UPCOMING EVENTS =====================
exports.getAllEvents = async (req, res) => {
  try {
    const events = await Event.find()
      .sort({ dateTime: 1 })
      .populate("createdBy", "name email");

    res.json(events);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};


// ===================== GET SINGLE EVENT =====================
exports.getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id)
      .populate("createdBy", "name email");

    if (!event) return res.status(404).json({ msg: "Event not found" });

    res.json(event);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};


// ===================== UPDATE EVENT =====================
exports.updateEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) return res.status(404).json({ msg: "Event not found" });

    if (String(event.createdBy) !== req.user.id) {
      return res.status(403).json({ msg: "Not allowed" });
    }

    const updates = req.body;

    if (req.file) {
      updates.image = req.file.path;
    }

    const updated = await Event.findByIdAndUpdate(req.params.id, updates, {
      new: true,
    });

    res.json({ msg: "Event updated", event: updated });

  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};


// ===================== DELETE EVENT =====================
exports.deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) return res.status(404).json({ msg: "Event not found" });

    if (String(event.createdBy) !== req.user.id) {
      return res.status(403).json({ msg: "Not allowed" });
    }

    await event.remove();

    res.json({ msg: "Event deleted" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

