// server/routes/event.routes.js

const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth.middleware");
const upload = require("../middleware/upload.middleware");

const {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
} = require("../controllers/event.controller");


// ===================== PROTECTED ROUTES =====================

// CREATE event (image supported)
router.post("/", auth, upload.single("image"), createEvent);

// GET all events (public or authenticated allowed depending on requirement)
router.get("/", getAllEvents);

// GET single event
router.get("/:id", getEventById);

// UPDATE event — must be creator
router.put("/:id", auth, upload.single("image"), updateEvent);

// DELETE event — must be creator
router.delete("/:id", auth, deleteEvent);

module.exports = router;
