import { updateAnime } from "../repositories/animes-repository";
import { AnimeModel } from "../models/anime-model";

export const serviceUpdateAnime = async (
  id: string,
  partial: Partial<AnimeModel>,
) => {
  return await updateAnime(id, partial);
};
