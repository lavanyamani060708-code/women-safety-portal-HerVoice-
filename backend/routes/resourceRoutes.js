const express = require("express");
const mongoose = require("mongoose");

const Resource = require("../models/Resource");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

// GET ALL RESOURCES
router.get("/", async (req, res) => {
  try {
    const resources = await Resource.find().sort({ dateAdded: -1 });

    res.status(200).json(resources);
  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch resources."
    });
  }
});

// GET SINGLE RESOURCE
router.get("/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid resource ID."
      });
    }

    const resource = await Resource.findById(req.params.id);

    if (!resource) {
      return res.status(404).json({
        message: "Resource not found."
      });
    }

    res.status(200).json(resource);
  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch resource."
    });
  }
});

// ADD RESOURCE - ADMIN ONLY
router.post("/", protect, async (req, res) => {
  try {
    const {
      title,
      category,
      description,
      contactNumber,
      websiteLink
    } = req.body;

    const resource = await Resource.create({
      title,
      category,
      description,
      contactNumber,
      websiteLink
    });

    res.status(201).json({
      message: "Resource added successfully.",
      resource
    });
  } catch (error) {
    res.status(400).json({
      message: error.message || "Unable to add resource."
    });
  }
});

// UPDATE RESOURCE - ADMIN ONLY
router.put("/:id", protect, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid resource ID."
      });
    }

    const {
      title,
      category,
      description,
      contactNumber,
      websiteLink
    } = req.body;

    const resource = await Resource.findByIdAndUpdate(
      req.params.id,
      {
        title,
        category,
        description,
        contactNumber,
        websiteLink
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!resource) {
      return res.status(404).json({
        message: "Resource not found."
      });
    }

    res.status(200).json({
      message: "Resource updated successfully.",
      resource
    });
  } catch (error) {
    res.status(400).json({
      message: error.message || "Unable to update resource."
    });
  }
});

// DELETE RESOURCE - ADMIN ONLY
router.delete("/:id", protect, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid resource ID."
      });
    }

    const resource = await Resource.findByIdAndDelete(req.params.id);

    if (!resource) {
      return res.status(404).json({
        message: "Resource not found."
      });
    }

    res.status(200).json({
      message: "Resource deleted successfully."
    });
  } catch (error) {
    res.status(500).json({
      message: "Unable to delete resource."
    });
  }
});

module.exports = router;