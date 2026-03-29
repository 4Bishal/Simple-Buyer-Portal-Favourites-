import express from "express";
import Favourite from "../models/Favourite.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();


router.get("/", authMiddleware, async (req, res) => {
    try {
        const favourites = await Favourite.find({
            userId: req.user.id
        });

        res.json(favourites);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});



router.post("/:propertyId", authMiddleware, async (req, res) => {
    try {
        const { propertyId } = req.params;

        const exists = await Favourite.findOne({
            userId: req.user.id,
            propertyId
        });

        if (exists) {
            return res.status(400).json({ message: "Already added" });
        }

        const fav = await Favourite.create({
            userId: req.user.id,
            propertyId
        });

        res.status(201).json(fav);

    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});

router.delete("/:propertyId", authMiddleware, async (req, res) => {
    try {
        const { propertyId } = req.params;

        const removedFavourite = await Favourite.findOneAndDelete({
            userId: req.user.id,
            propertyId
        });

        if (!removedFavourite) {
            return res.status(404).json({ message: "Favourite not found" });
        }

        res.json({ message: "Removed from favourites" });

    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});


export default router;