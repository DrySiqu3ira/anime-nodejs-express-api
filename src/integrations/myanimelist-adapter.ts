import { AnimeModel } from "../models/anime-model";

// Adapter para normalizar um objeto vindo de uma fonte externa (ex.: MyAnimeList)
// Exemplo de uso: passar o JSON já obtido da API/serviço e chamar `normalize`
export const normalizeFromMAL = (input: any): AnimeModel => {
  // Mapping genérico: ajustar conforme o formato real da fonte
  return {
    id: (
      input.id ||
      input.mal_id ||
      input.slug ||
      input.title ||
      Date.now()
    ).toString(),
    title: input.title || input.name || "",
    synopsis: input.synopsis || input.description || "",
    year: input.year || input.aired?.from?.slice(0, 4) || 0,
    protagonists:
      input.protagonists ||
      (input.characters || []).map((c: any) => c.name).slice(0, 3),
    genres: input.genres ? input.genres.map((g: any) => g.name || g) : [],
  } as AnimeModel;
};
