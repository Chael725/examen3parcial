import { body } from "express-validator"

export const createOfferValidator = [
    body("name").isString().withMessage("nombre debe ser string").bail().trim().isLength({ min: 1, max: 255 }).withMessage("npmbre debe tener entre 1 y 255 caracteres"),
    body("discountPercentage").notEmpty().withMessage("se necesita un descuento").bail().custom((value) => typeof value === "number" && Number.isInteger(value) && value >= 1 && value <= 100).withMessage("porcentaje de descuento debe ser entre 1 y 100")
]