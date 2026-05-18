import { Request, Response } from "express";
import { serviceListAnimes } from "../services/list-animes-service";
import { serviceFilterAnimes } from "../services/filter-animes-service";
import { serviceCreateAnime } from "../services/create-anime-service";
import { serviceUpdateAnime } from "../services/update-anime-service";
import { serviceDeleteAnime } from "../services/delete-anime-service";
import { getById } from "../repositories/animes-repository";

const makeId = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "") +
  "-" +
  Date.now().toString(36).slice(-5);

export const getListAnimes = async (req: Request, res: Response) => {
  const animes = await serviceListAnimes();
  return res.status(200).json(animes);
};

export const getFilterAnimes = async (req: Request, res: Response) => {
  const query = new URLSearchParams(req.query as any);
  const animes = await serviceFilterAnimes(query);
  return res.status(200).json(animes);
};

export const getAnimeById = async (req: Request, res: Response) => {
  const id = req.params.id;
  const found = await getById(id);
  if (!found) return res.status(404).json({ message: "Anime não encontrado" });
  return res.status(200).json(found);
};

export const createAnime = async (req: Request, res: Response) => {
  const body = req.body;
  if (!body.title || !body.synopsis || !body.year || !body.protagonists) {
    return res.status(400).json({ message: "Dados incompletos" });
  }

  const id = body.id || makeId(body.title);
  const anime = { id, ...body };
  const created = await serviceCreateAnime(anime);
  return res.status(201).json(created);
};

export const updateAnime = async (req: Request, res: Response) => {
  const id = req.params.id;
  const partial = req.body;
  const updated = await serviceUpdateAnime(id, partial);
  if (!updated)
    return res.status(404).json({ message: "Anime não encontrado" });
  return res.status(200).json(updated);
};

export const deleteAnime = async (req: Request, res: Response) => {
  const id = req.params.id;
  const ok = await serviceDeleteAnime(id);
  if (!ok) return res.status(404).json({ message: "Anime não encontrado" });
  return res.status(204).send();
};
