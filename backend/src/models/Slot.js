const mongoose = require("mongoose");

const slotSchema = new mongoose.Schema(
  {
    slotNo: {
      type: Number,
      required: true,
      unique: true,
      min: 1,
    },
    isCovered: {
      type: Boolean,
      required: true,
    },
    isEVCharging: {
      type: Boolean,
      required: true,
    },
    isOccupied: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Slot", slotSchema);
