const { Schema, model } = require("mongoose");

const checklistSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
    },
    shiftType: {
      type: String,
      required: true,
      enum: ["Open", "Mid", "Close"],
    },
    area: {
      type: String,
      required: true,
      enum: ["Server", "Bar", "Host"],
    },
    date: {
      type: Date,
      default: Date.now,
      required: true,
    },
    // New: links each checklist to the user who made it
    owner: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

const Checklist = model("Checklist", checklistSchema);

module.exports = Checklist;
