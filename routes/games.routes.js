import { Router } from "express";
import GamesCollection from "../models/models.js";

const router = Router();

// CREATE
router.post("/", async (req, res, next) => {
    try {
        const newGame = await GamesCollection.create(req.body);
        res.status(201).json(newGame);
    } catch (error) {
        next(error);
    }
});

// READ
router.get("/", async (req, res, next) => {
    try {
        const Games = await GamesCollection.find();
        res.status(200).json(Games);
    } catch (error) {
        next(error);
    }
});

// READ
router.get("/:id", async (req, res, next) => {
    try {
        const Game = await GamesCollection.findById(req.params.id);
        res.status(200).json(Game);
    } catch (error) {
        next(error);
    }
});

// UPDATE
router.put("/:id", async (req, res, next) => {
    try {
        const updatedGame = await GamesCollection.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!updatedGame) {
            return res.status(404).json({ error: "Jogo não encontrado" });
        }

        res.status(200).json(updatedGame);
    } catch (error) {
        next(error);
    }
});

// DELETE
router.delete("/:id", async (req, res, next) => {
    try {
        const deleteGame = await GamesCollection.findByIdAndDelete(req.params.id);
        if (!deleteGame) {
            return res.status(404).json({ error: "Jogo não encontrado" });
        }
        res.status(200).json(deleteGame);
    } catch (error) {
        next(error);
    }
});

export default router;