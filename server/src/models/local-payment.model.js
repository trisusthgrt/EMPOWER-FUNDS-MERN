import mongoose from "mongoose";

const localPaymentSchema = new mongoose.Schema(
  {
    paymentId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 1,
    },
    status: {
      type: String,
      enum: ["pending", "recorded"],
      default: "pending",
    },
  },
  { timestamps: true }
);

const LocalPaymentModel = mongoose.model("localpayments", localPaymentSchema);

export default LocalPaymentModel;
