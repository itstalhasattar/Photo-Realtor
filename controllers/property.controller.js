import Property from "../models/property.model.js"


export const getRental = async (req,res)=>{
    const rentalProperties = await Property.find({propertyCategory:"rent"})
    res.status(200).json(rentalProperties)
}