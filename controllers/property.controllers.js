import mongoose from "mongoose";
import Property from "../models/property.model.js";

export const getProperties = async (req, res) => {
  try {
    const filters = {};
    const { listingType: paramListingType } = req.params;
    const {
      listingType: queryListingType,
      city,
      bedrooms,
      minPrice,
      maxPrice,
      propertyType,
    } = req.query;

    if (paramListingType || queryListingType) {
      filters.listingType = paramListingType || queryListingType;
    }

    if (propertyType) filters.propertyType = propertyType;
    if (city) filters["address.city"] = city;
    if (bedrooms) filters.bedrooms = Number(bedrooms);

    const properties = await Property.find(filters);
    res.status(200).json(properties);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

export const getPropById = async (req, res) => {
  try {
    const { propId } = req.params;
    const property = await Property.findById(propId);

    if (!property) {
      return res.status(404).json({ error: "Property Not Found" });
    }

    res.status(200).json(property);
  } catch (error) {
    res.json({ error: error.message });
  }
};

export const postProperties = async (req, res) => {
  try {
    const {
      title,
      description,
      listingType,
      propertyType,
      status,
      address,
      pricing,
      furnished,
      bedrooms,
      size,
      yearBuild,
      images,
    } = req.body;

    const newProperty = await Property.create({
      title,
      description,
      listingType,
      propertyType,
      status,
      address,
      pricing: Number(pricing),
      furnished,
      bedrooms: Number(bedrooms),
      size: Number(size),
      yearBuild: Number(yearBuild),
      createdBy: req.user.userID,
      images,
    });

    res.status(201).json(newProperty);
    console.log("Property Saved");
  } catch (error) {
    res.json({ error: error.message });
  }
};

export const delProperties = async (req, res) => {
  try {
    const { propId } = req.params;
    if (!req.user?.userID) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const deleted = await Property.findOneAndDelete({
      _id: propId,
      createdBy: req.user.userID,
    });
    if (!deleted) return res.status(403).json({ error: "Forbidden" });

    res.status(200).json({ message: "Property Deleted" });
  } catch (error) {
    res.json({ error: error.message });
  }
};

export const updateProperties = async (req, res) => {
  try {
    const { propId } = req.params;
    if (!req.user?.userID) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const updates = req.body;
    const updatedProperty =  await Property.findOneAndUpdate(
      { _id: propId, createdBy: req.user.userID },
      updates,
      {
        new: true,
        runValidators: true,
      }
    );
    if (!updatedProperty) {
      return res.status(403).json({ error: "Forbidden" });
    }

    res.status(200).json({ updatedProperty });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};
