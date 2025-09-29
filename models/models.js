import mongoose from "mongoose";

const GamesCollectionSchema = new mongoose.Schema({
    titulo: String,
    genero: String,
    plataforma: String,
    lancamento: Number,
}, { versionKey: false });

export default mongoose.model("GamesCollection", GamesCollectionSchema);