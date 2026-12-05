const { Schema, model } = require("mongoose");

const taskSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
    },
    status: {
      type: String,
      enum: ["To Do", "In Progress", "Done"],
      default: "To Do",
    },
    station: {
      type: String,
      trim: true,
    },
    checklist: {
      type: Schema.Types.ObjectId,
      ref: "Checklist",
      required: true,
    },
  },
  { timestamps: true },
);

const Task = model("Task", taskSchema);

module.exports = Task;
