const express = require("express");
const Slot = require("../models/Slot");

const router = express.Router();

const isBoolean = (value) => typeof value === "boolean";

router.post("/park", async (req, res, next) => {
  try {
    const { needsEV, needsCover } = req.body;

    if (needsEV !== undefined && !isBoolean(needsEV)) {
      return res.status(400).json({ message: "needsEV must be boolean" });
    }

    if (needsCover !== undefined && !isBoolean(needsCover)) {
      return res.status(400).json({ message: "needsCover must be boolean" });
    }

    const filter = { isOccupied: false };
    if (needsEV) {
      filter.isEVCharging = true;
    }
    if (needsCover) {
      filter.isCovered = true;
    }

    const slot = await Slot.findOneAndUpdate(
      filter,
      { isOccupied: true },
      { new: true, sort: { slotNo: 1 } }
    );

    if (!slot) {
      return res.status(404).json({ message: "No slot available" });
    }

    return res.json({
      message: "Slot allocated",
      slot,
    });
  } catch (err) {
    return next(err);
  }
});

router.post("/unpark", async (req, res, next) => {
  try {
    const slotNoNumber = Number(req.body.slotNo);

    if (!Number.isInteger(slotNoNumber) || slotNoNumber <= 0) {
      return res.status(400).json({
        message: "slotNo must be a positive integer",
      });
    }

    const slot = await Slot.findOne({ slotNo: slotNoNumber });
    if (!slot) {
      return res.status(404).json({ message: "Slot not found" });
    }

    if (!slot.isOccupied) {
      return res.json({ message: "Slot already free", slot });
    }

    slot.isOccupied = false;
    await slot.save();

    return res.json({ message: "Slot freed", slot });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
