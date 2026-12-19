const Service = require("../models/Service");

// GET ALL SERVICES
exports.getServices = async (req, res) => {
  try {
    const services = await Service.find({ isActive: true });

    return res.status(200).json({
      count: services.length,
      services,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Failed to fetch services",
    });
  }
};

// GET SINGLE SERVICE
exports.getServiceById = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);

    if (!service || !service.isActive) {
      return res.status(404).json({
        message: "Service not found",
      });
    }

    return res.status(200).json({ service });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        message: "Invalid service ID",
      });
    }

    return res.status(500).json({
      message: "Failed to fetch service",
    });
  }
};

// CREATE SERVICE
exports.createService = async (req, res) => {
  try {
    const { name, description, duration, price } = req.body;

    if (!name || !description || !duration || price == null) {
      return res.status(400).json({
        message: "Please provide all service details",
      });
    }

    const service = await Service.create({
      name,
      description,
      duration,
      price,
    });

    return res.status(201).json({
      message: "Service created successfully",
      service,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Failed to create service",
    });
  }
};

// UPDATE SERVICE
exports.updateService = async (req, res) => {
  try {
    const service = await Service.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!service) {
      return res.status(404).json({
        message: "Service not found",
      });
    }

    return res.status(200).json({
      message: "Service updated successfully",
      service,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        message: "Invalid service ID",
      });
    }

    return res.status(500).json({
      message: "Failed to update service",
    });
  }
};

// DELETE SERVICE (SOFT DELETE)
exports.deleteService = async (req, res) => {
  try {
    const service = await Service.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true },
    );

    if (!service) {
      return res.status(404).json({
        message: "Service not found",
      });
    }

    return res.status(200).json({
      message: "Service deactivated successfully",
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        message: "Invalid service ID",
      });
    }

    return res.status(500).json({
      message: "Failed to delete service",
    });
  }
};
