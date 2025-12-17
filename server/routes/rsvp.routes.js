// server/routes/rsvp.routes.js

const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth.middleware");

const {
  joinEvent,
  leaveEvent,
  getAttendees,
} = require("../controllers/rsvp.controller");


// RSVP routes
router.post("/:id/join", auth, joinEvent);
router.post("/:id/leave", auth, leaveEvent);
router.get("/:id/attendees", auth, getAttendees);

module.exports = router;
