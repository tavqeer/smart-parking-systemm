const express = require("express");
const Slot = require("../models/Slot");

const router = express.Router();

const isBoolean = (value) => typeof value === "boolean";

router.get("/", async (req, res, next) => {
  try {
    const slots = await Slot.find().sort({ slotNo: 1 });
    res.json(slots);
  } catch (err) {
    next(err);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const { slotNo, isCovered, isEVCharging } = req.body;
    const slotNoNumber = Number(slotNo);

    if (!Number.isInteger(slotNoNumber) || slotNoNumber <= 0) {
      return res.status(400).json({
        message: "slotNo must be a positive integer",
      });
    }

    if (!isBoolean(isCovered) || !isBoolean(isEVCharging)) {
      return res.status(400).json({
        message: "isCovered and isEVCharging must be boolean",
      });
    }

    const newSlot = await Slot.create({
      slotNo: slotNoNumber,
      isCovered,
      isEVCharging,
      isOccupied: false,
    });

    return res.status(201).json(newSlot);
  } catch (err) {
    if (err && err.code === 11000) {
      return res.status(409).json({
        message: "slotNo already exists",
      });
    }
    return next(err);
  }
});

module.exports = router;
