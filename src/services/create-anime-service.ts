import { createAnime } from "../repositories/animes-repository";
import { AnimeModel } from "../models/anime-model";

export const serviceCreateAnime = async (anime: AnimeModel) => {
  return await createAnime(anime);
};
