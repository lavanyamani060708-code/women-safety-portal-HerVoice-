
const mongoose = require("mongoose");

const resourceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    category: {
      type: String,
      required: true,
      enum: [
        "Rights",
        "Scheme",
        "Helpline",
        "Organization"
      ]
    },

    description: {
      type: String,
      required: true,
      minlength: 20
    },

    contactNumber: {
      type: String,
      default: ""
    },

    websiteLink: {
      type: String,
      default: "",
      validate: {
        validator: function(value) {
          return !value || /^https?:\/\/.+/i.test(value);
        },
        message: "Enter a valid website URL"
      }
    }
  },
  {
    timestamps: { createdAt: "dateAdded", updatedAt: true }
  }
);

module.exports = mongoose.model("Resource", resourceSchema);
