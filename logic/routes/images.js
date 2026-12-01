const express = require("express");
const mongoose = require("mongoose");
const multer = require("multer");
const path = require("path");
const ImageModel = require("../models/image");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const filename = `${Date.now()}-${require("crypto").randomUUID()}${ext}`;

    cb(null, filename);
  },
});

const upload = multer({ storage });

const imageRoutes = express.Router();

imageRoutes.post("/upload", upload.single("file"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: "Image is required",
    });
  }

  const name = req.body["metadata[name]"] || req.body.metadata?.name;

  const description =
    req.body["metadata[description]"] || req.body.metadata?.description;

  if (!name || !description) {
    return res.status(400).json({
      success: false,
      message: "Image name and description are required",
    });
  }

  const image = await ImageModel.create({
    metadata: {
      name,
      description,
    },
    image: req.file.path,
  });

  return res.status(201).json({
    success: true,
    message: "Image uploaded successfully",
    data: image,
  });
});
// read images
// use read query
imageRoutes.get("/", async (req, res) => {
  const images = await ImageModel.find().sort({ createdAt: -1 });

  if (images.length === 0) {
    return res.status(200).json({
      sucess: false,
      message: "No images found",
    });
  }
  res.status(200).json({
    sucess: true,
    message: "Images retrieved",
    data: images,
  });
});

// read image by id
imageRoutes.get("/:id", async (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({
      sucess: false,
      message: "Id is required!",
    });
  }

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      sucess: false,
      message: "Id is required!",
    });
  }

  const image = await ImageModel.findById(id);

  if (!image) {
    return res.status(400).json({
      sucess: false,
      message: "Image not found!",
    });
  }

  res.status(200).json({
    sucess: true,
    message: "Get image by id",
    data: image,
  });
});

// read image
imageRoutes.get("name/:name", async (req, res) => {
  const { name } = req.params;

  if (!name) {
    return res.status(400).json({
      sucess: false,
      message: "Id is required!",
    });
  }

  const image = await ImageModel.findOne({ "metadata.name": name });

  if (!image) {
    return res.status(400).json({
      sucess: false,
      message: "Image not found!",
    });
  }

  res.status(200).json({
    sucess: true,
    message: "Get image by id",
    data: image,
  });
});

imageRoutes.put("/:id", upload.single("file"), async (req, res) => {
  const { id } = req.params;

  console.log("BODY:", req.body);
  console.log("FILE:", req.file);

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid ID",
    });
  }

  const updateData = {
    name: req.body.metadata.name,
    description: req.body.metadata.description,
  };

  if (req.file) {
    updateData.image = req.file.path;
  }

  const newImage = await ImageModel.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  });

  if (!newImage) {
    return res.status(404).json({
      success: false,
      message: "Image not found",
    });
  }

  return res.status(200).json({
    success: true,
    message: "Image updated successfully",
    data: newImage,
  });
});

module.exports = imageRoutes;
