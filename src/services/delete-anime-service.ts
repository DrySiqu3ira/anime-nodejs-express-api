import { deleteAnime } from "../repositories/animes-repository";

export const serviceDeleteAnime = async (id: string) => {
  return await deleteAnime(id);
};
