import express from "express";
import Property from "../models/property.model.js";
import { getRental } from "../controllers/property.controller.js";

const propRouter = express.Router()


propRouter.get("/", (req, res) => {
  res.status(200).send("Welcome to the Homepage");
});
propRouter.get("/lease", getRental)

propRouter.get("/sale", (req, res) => {
  res.status(200).send("Welcome to the BUY Properties");
});

propRouter.post("/", async (req, res) => {
  const { propertyName, propertyAddress, propertyCategory } = req.body
  const newProperty = new Property({ propertyName, propertyAddress, propertyCategory })
  await newProperty.save()
  res.status(201).json({ msg: "data created" })
})

export default propRouter;