const mongoose = require("mongoose");

// Image schema
const imageSchema = new mongoose.Schema(
  {
    metadata: {
      name: {
        type: String,
        required: [true, "Enter associated name for the image"],
        unique: true,
        trim: true,
      },
      description: {
        type: String,
        required: [true, "Enter associated description for the image"],
        trim: true,
      },
    },
    image: {
      type: String,
      required: [true, "Enter associated image"],
      unique: true,
    },
  },
  { timestamps: true },
);

// Image model
const ImageModel = mongoose.model("Image", imageSchema);

module.exports = ImageModel;
