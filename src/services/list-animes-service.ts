import { getAll } from "../repositories/animes-repository";
import { AnimeModel } from "../models/anime-model";

export const serviceListAnimes = async (): Promise<AnimeModel[]> => {
  const animes = await getAll();
  return animes;
};
