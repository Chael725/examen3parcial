import type { Request, Response } from "express"
import {Offer} from "../models/index.ts"
import { generateSixDigitCode } from "../utils/generateCode.util.ts";

export class OfferController{
    public async createOffer(req: Request, res: Response){
            try{
                const { name, discountPercentage } = req.body;
                const code = generateSixDigitCode();

                const offer = await Offer.create({
                    name: name.trim(),
                    code,
                    discountPercentage,
                    isUsed: false,
                });

                return res.status(201).json(offer);
            }catch(error){
                return res.status(500).json({ message: "error"});
            }
    }

    public async getOffers(req: Request, res: Response){
        try{
            const offers = await Offer.findAll({ where: { isUsed: false }, attributes: ["id", "name", "code", "discountPercentage", "isUsed"]});
            return res.status(200).json(offers);
        }catch(error){
            return res.status(500).json({ message: "error" });
        }
    }
}