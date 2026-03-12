const mongoose = require("mongoose");

const workItemSchema = new mongoose.Schema(
  {
    title: { 
      type: String, 
      required: true, 
      trim: true
    },
    description: { 
      type: String, 
      trim: true, 
      default: ""
    },
    status: {
      type: String,
      enum: ["todo", "in-progress", "review", "done"],
      default: "todo",
    },
    priority: {
      type: String,
      enum: ["low", "medium", "high", "critical"],
      default: "medium",
    },
    dueDate: { 
      type: Date, 
      default: null 
    },
    assignedTo: { 
      type: String, 
      trim: true, 
      default: "" 
    },
    tags: { 
      type: [String], 
      default: [] 
    },
  },
  { timestamps: true }
);

workItemSchema.index({ title: "text", description: "text", assignedTo: "text" });

module.exports = mongoose.model("WorkItem", workItemSchema);