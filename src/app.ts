import express from "express";
import animesRouter from "./routes/animes-routes";

export const app = express();

app.use(express.json());
app.use("/api", animesRouter);

app.get("/", (req, res) =>
  res.send("API de Animes com protagonistas femininas"),
);
