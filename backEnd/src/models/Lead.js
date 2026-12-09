import mongoose from "mongoose";

const interactionSchema = new mongoose.Schema(
  {
    method: {
      type: String,
      enum: ["Call", "WhatsApp", "Email", "Meeting", "Other"],
    },
    note: {
      type: String,
      trim: true,
    },
    followUpAt: {
      type: Date,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false }
);

const leadSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    mobile: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    course: {
      type: String,
      required: true,
      trim: true,
    },
    source: {
      type: String,
      trim: true,
      default: "Other",
    },
    status: {
      type: String,
      enum: ["New", "Interested", "Converted", "Lost"],
      default: "New",
    },
    nextFollowUpAt: {
      type: Date,
    },
    isDeleted: {
  type: Boolean,
  default: false,
},
    history: [interactionSchema],
  },
  { timestamps: true }
);

const Lead = mongoose.model("Lead", leadSchema);

export default Lead;