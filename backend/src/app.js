const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");

const healthRouter = require("./routes/health");
const slotsRouter = require("./routes/slots");
const parkingRouter = require("./routes/parking");
const { notFound, errorHandler } = require("./middleware/error");

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
});
app.use(limiter);

app.use("/api/health", healthRouter);
app.use("/api/slots", slotsRouter);
app.use("/api/parking", parkingRouter);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
