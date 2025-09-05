import mongoose from "mongoose";

const refreshTokenScheme = new mongoose.Schema(
  {
    sessionId: String,
    expiresAt: Date
  },
  { _id: false, timestamps: true }
);

const userSchema = mongoose.Schema(
  {
    fullName: { type: String, required: true },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    phone: { type: String, required: true },
    password: { type: String, required: true },

    accountStatus: {
      type: String,
      enum: ["active", "pending", "suspended", "deactivated"],
    },

    role: {
      type: String,
      enum: ["admin", "user", "agent"],
      default: "user",
      required: true,
    },
    address: {
      street1: String,
      street2: String,
      city: String,
      stateProvince: String,
      country: String,
    },
    sessions: {
      type: [refreshTokenScheme],
      default: [],
    },
  },
  { timestamps: true }
);

userSchema.index({ "sessions.sessionId": 1 });

const User = mongoose.model("user", userSchema);
export default User;
