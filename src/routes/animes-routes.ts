import { Router } from "express";
import {
  getListAnimes,
  getFilterAnimes,
  getAnimeById,
  createAnime,
  updateAnime,
  deleteAnime,
} from "../controllers/animes-controller";
import { animeValidationRules, validate } from "../utils/validation";

const router = Router();

// GET /api/animes - lista todos ou filtra por query params
router.get("/animes", async (req, res) => {
  // se houver query params, usa o filtro
  if (Object.keys(req.query).length > 0) {
    return await getFilterAnimes(req, res);
  }

  return await getListAnimes(req, res);
});

// GET /api/animes/:id - detalhe simples
router.get("/animes/:id", getAnimeById);

// CRUD
router.post("/animes", animeValidationRules(), validate, createAnime);
router.put("/animes/:id", animeValidationRules(), validate, updateAnime);
router.delete("/animes/:id", deleteAnime);

export default router;
