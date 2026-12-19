const Appointment = require("../models/Appointment");
const Service = require("../models/Service");

// CREATE APPOINTMENT
exports.createAppointment = async (req, res) => {
  try {
    const { serviceId, date, timeSlot, reason } = req.body;

    // Validate input
    if (!serviceId || !date || !timeSlot) {
      return res.status(400).json({
        message: "Service, date and time slot are required",
      });
    }

    // Find service
    const service = await Service.findOne({
      _id: serviceId,
      isActive: true,
    });

    if (!service) {
      return res.status(404).json({
        message: "Service not found or unavailable",
      });
    }

    // Normalize date to midnight UTC
    const appointmentDate = new Date(`${date}T00:00:00.000Z`);

    if (
      Number.isNaN(appointmentDate.getTime()) ||
      appointmentDate.toISOString().slice(0, 10) !== date
    ) {
      return res.status(400).json({
        message: "Invalid appointment date",
      });
    }

    // Check that appointment is not in the past
    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);

    if (appointmentDate < today) {
      return res.status(400).json({
        message: "Cannot book an appointment in the past",
      });
    }

    // Create appointment
    const appointment = await Appointment.create({
      userId: req.userId,
      serviceId,
      date: appointmentDate,
      timeSlot,
      reason,
      price: service.price,
    });

    return res.status(201).json({
      message: "Appointment booked successfully",
      appointment,
    });
  } catch (error) {
    // Another user may have booked the same slot
    if (error.code === 11000) {
      return res.status(409).json({
        message: "This time slot is already booked",
      });
    }

    console.error("Booking error:", error);

    return res.status(500).json({
      message: "Failed to book appointment",
    });
  }
};

// GET LOGGED-IN USER'S APPOINTMENTS
exports.getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({
      userId: req.userId,
    })
      .populate("serviceId", "name duration price")
      .sort({ date: 1 });

    return res.status(200).json({
      count: appointments.length,
      appointments,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Failed to fetch your appointments",
    });
  }
};

// GET ALL APPOINTMENTS (ADMIN)
exports.getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate("userId", "name email")
      .populate("serviceId", "name duration price")
      .sort({ date: 1 });

    return res.status(200).json({
      count: appointments.length,
      appointments,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Failed to fetch appointments",
    });
  }
};

// CANCEL APPOINTMENT
exports.cancelAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findOne({
      _id: req.params.id,
      userId: req.userId,
    });

    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found",
      });
    }

    if (appointment.status !== "upcoming") {
      return res.status(400).json({
        message: "Only upcoming appointments can be cancelled",
      });
    }

    appointment.status = "cancelled";
    await appointment.save();

    return res.status(200).json({
      message: "Appointment cancelled successfully",
      appointment,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        message: "Invalid appointment ID",
      });
    }

    console.error(error);

    return res.status(500).json({
      message: "Failed to cancel appointment",
    });
  }
};

// UPDATE APPOINTMENT STATUS (ADMIN)
exports.updateAppointmentStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = ["upcoming", "completed", "cancelled"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid appointment status",
      });
    }

    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found",
      });
    }

    return res.status(200).json({
      message: "Appointment status updated",
      appointment,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        message: "Invalid appointment ID",
      });
    }

    console.error(error);

    return res.status(500).json({
      message: "Failed to update appointment status",
    });
  }
};
