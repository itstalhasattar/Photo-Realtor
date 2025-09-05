import mongoose, { Schema } from "mongoose";

const propertySchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    listingType: {
      type: String,
      enum: ["sale", "lease", "both"],
      required: true,
    },
    propertyType: {
      type: String,
      enum: [
        "house",
        "apartment",
        "condo",
        "townhouse",
        "duplex",
        "triplex",
        "loft",
        "studio",
        "land",
        "farm",
        "commercial",
        "industrial",
      ],
      required: true,
    },
    status: {
      type: String,
      enum: ["draft", "active", "pending", "sold", "rented", "off-market"],
    },
    address: {
      street1: { type: String, required: true },
      street2: { type: String },
      city: { type: String, required: true, index: true },
      stateProvince: { type: String, required: true },
      postalCode: { type: String, required: true },
      country: { type: String, required: true },
    },
    pricing: { type: Number, required: true },
    furnished: { type: Boolean, default: false },
    bedrooms: { type: Number, min: 0, default: 0 },
    size: { type: Number },
    yearBuild: { type: Number },
    images: [
      {
        url: { type: String, required: true },
      },
    ],
    createdBy: { type: Schema.Types.ObjectId, ref: "User", index: true },
  },
  { timestamps: true }
);

const Property = mongoose.model("Property", propertySchema);

export default Property;
