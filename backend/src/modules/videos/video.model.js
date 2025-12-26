const mongoose = require("mongoose");

const videoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    filename: {
      type: String,
      required: true,
    },

    organization: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
    },

    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    status: {
      type: String,
      enum: ["uploaded", "processing", "safe", "flagged", "failed"],
      default: "uploaded",
    },

    size: Number,
    duration: Number,
    sensitivityScore: Number,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Video", videoSchema);
