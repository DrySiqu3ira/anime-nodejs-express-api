import fs from "fs";
import path from "path";

import { AnimeModel } from "../models/anime-model";

const pathData = path.join(__dirname, "./animes.json");

const readAll = (): AnimeModel[] => {
  const language = "utf-8";
  const rawData = fs.readFileSync(pathData, language);
  const jsonFile: AnimeModel[] = JSON.parse(rawData || "[]");
  return jsonFile;
};

const writeAll = (data: AnimeModel[]) => {
  fs.writeFileSync(pathData, JSON.stringify(data, null, 2), "utf-8");
};

export const getAll = async (filters?: {
  title?: string;
  protagonist?: string;
  year?: number;
}): Promise<AnimeModel[]> => {
  let items = readAll();

  if (filters) {
    if (filters.title) {
      items = items.filter((a) =>
        a.title.toLowerCase().includes(filters.title!.toLowerCase()),
      );
    }

    if (filters.protagonist) {
      items = items.filter((a) =>
        a.protagonists.some((p) =>
          p.toLowerCase().includes(filters.protagonist!.toLowerCase()),
        ),
      );
    }

    if (filters.year) {
      items = items.filter((a) => a.year === filters.year);
    }
  }

  return items;
};

export const getById = async (id: string): Promise<AnimeModel | undefined> => {
  const all = readAll();
  return all.find((a) => a.id === id);
};

export const createAnime = async (anime: AnimeModel): Promise<AnimeModel> => {
  const all = readAll();
  all.push(anime);
  writeAll(all);
  return anime;
};

export const updateAnime = async (
  id: string,
  partial: Partial<AnimeModel>,
): Promise<AnimeModel | undefined> => {
  const all = readAll();
  const idx = all.findIndex((a) => a.id === id);
  if (idx === -1) return undefined;
  const updated = { ...all[idx], ...partial };
  all[idx] = updated;
  writeAll(all);
  return updated;
};

export const deleteAnime = async (id: string): Promise<boolean> => {
  const all = readAll();
  const filtered = all.filter((a) => a.id !== id);
  if (filtered.length === all.length) return false;
  writeAll(filtered);
  return true;
};
