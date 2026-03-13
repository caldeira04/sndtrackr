import { z } from "zod";

export const spotifySearchQuerySchema = z.object({
  q: z.string().min(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

export const spotifyAlbumSchema = z.object({
  id: z.string(),
  name: z.string(),
  artistName: z.string(),
  imageUrl: z.string().url().nullable(),
  externalUrl: z.string().url().nullable(),
  releaseYear: z.number().int().nullable(),
});

export const spotifySearchResponseSchema = z.object({
  albums: z.array(spotifyAlbumSchema),
});

export const imageProxyQuerySchema = z.object({
  url: z.string().url(),
});
