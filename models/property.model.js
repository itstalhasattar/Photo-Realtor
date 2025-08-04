import mongoose from "mongoose";

const propertySchema = new mongoose.Schema(
    {
        propertyName:{ type: String, required: true },
        propertyAddress: { type: String, required: true },
        propertyCategory: { type: String, enum: ["lease", "sale"] }

    }, { timestamps: true })

const Property = mongoose.model("Property", propertySchema)

export default Property


