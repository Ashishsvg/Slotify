const express = require("express");
const router = express.Router();

const {
  createAppointment,
  getMyAppointments,
  getAllAppointments,
  cancelAppointment,
  updateAppointmentStatus,
} = require("../controllers/appointmentController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

router.post("/", protect, createAppointment);
router.get("/my", protect, getMyAppointments);
router.get("/", protect, adminOnly, getAllAppointments);
router.patch("/:id/cancel", protect, cancelAppointment);
router.patch("/:id/status", protect, adminOnly, updateAppointmentStatus);

module.exports = router;
