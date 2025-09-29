import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./db.js";
import gamesRouter from "./routes/games.routes.js";
import errorHandler from "./errors/errorHandler.js";
import logger from "./errors/logger.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(logger);
 
// Conectar ao banco de dados
connectDB();

// Usar as rotas de games

app.use("/games", gamesRouter);

// Middleware de erro centralizado
app.use(errorHandler);

app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
