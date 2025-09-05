import mongoose from "mongoose";

export const validateObjectId = (req, res, next) => {
  const { propId } = req.params;
  if (!mongoose.isValidObjectId(propId)) {
        return res.status(400).json({ error: "Invalid property ID" });

  }
  next();
};
