const GetStatus = (req, res) => {
  res.status(200).json({
    sucess: true,
    message: "System is healthy",
  });
};

module.exports = GetStatus;
