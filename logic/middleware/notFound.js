const NotFound = (req, res) => {
  res.status(404).json({ message: "Invalid path" });
};

module.exports = NotFound;
