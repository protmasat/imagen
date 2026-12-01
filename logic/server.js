const express = require("express");

const errorHandler = require("./middleware/errorHandler");
const GetStatus = require("./middleware/checkHealthy");
const NotFound = require("./middleware/notFound");
const imageRoutes = require("./routes/images");
const ConnectDB = require("./config/DB");
const setupOpenApi = require("./config/openapi");

const dotenv = require("dotenv").config();
const app = express();

app.disable("x-powered-by");

const PORT = process.env.PORT || 3400;

setupOpenApi(app);

app.use(express.json());
app.use("/api/v1/images/", imageRoutes);

app.use("/uploads", express.static("uploads"));

app.get("/", (req, res) => {
  res.status(200).json({ sucess: true, message: "OK" });
});

app.use("/api/v1/healthy", GetStatus);

app.use("/", NotFound);
app.use(errorHandler);

app.listen(PORT, () => {
  ConnectDB();
  console.log(`listening at http://localhost:${PORT}`);
});

// http://localhost:3400/uploads/
