import express from "express";
import {
  getProperties,
  postProperties,
  delProperties,
  updateProperties,
  getPropById,
} from "../controllers/property.controllers.js";
import { validateObjectId } from "../middlewares/validateObjectId.middlewares.js";
import { authenticate } from "../middlewares/auth.middlewares.js";

const propRouter = express.Router();

//Route to server GET REQUESTS for API
//Also sent the querry params here
propRouter.get("/",  getProperties);

propRouter.get("/type/:listingType", getProperties);

propRouter.get("/:propId", validateObjectId, getPropById);

//Route for Storing Properties in DB
propRouter.post("/",authenticate, postProperties);

propRouter.delete("/:propId", validateObjectId,authenticate, delProperties);

propRouter.patch("/:propId", validateObjectId,authenticate, updateProperties);

export default propRouter;
