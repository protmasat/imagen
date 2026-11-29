const express = require("express");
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
  console.log(req.file);

  if (!req.file) {
    return res.status(400).json({
      sucess: false,
      message: "Image is required",
    });
  }

  const { name, description } = req.body;

  if (!name || !description || !image) {
    return res
      .status(400)
      .json({ message: "Image name, description is required" });
  }

  const image = await ImageModel.create({
    name,
    description,
    image: req.file,
  });

  res.json({
    sucess: true,
    message: "Image uploaded successfully",
    image,
  });
});

// read images
// use read query
imageRoutes.get("/", async (req, res) => {
  res.status(200).json({
    sucess: true,
    message: "Get images",
  });
});

// read image by id
imageRoutes.get("/:id", async (req, res) => {
  res.status(200).json({
    sucess: true,
    message: "Get image by id",
  });
});

// read image
imageRoutes.get("/:name", async (req, res) => {
  res.status(200).json({
    sucess: true,
    message: "Get image by name",
  });
});

module.exports = imageRoutes;
