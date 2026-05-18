import { getAll } from "../repositories/animes-repository";
import { AnimeModel } from "../models/anime-model";

export const serviceFilterAnimes = async (
  query: URLSearchParams,
): Promise<AnimeModel[]> => {
  const title = query.get("title") || undefined;
  const protagonist = query.get("protagonist") || undefined;
  const year = query.get("year") ? Number(query.get("year")) : undefined;

  const animes = await getAll({ title, protagonist, year });

  return animes;
};
