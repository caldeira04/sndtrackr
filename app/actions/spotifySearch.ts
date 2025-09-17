import { SpotifyApi } from "@spotify/web-api-ts-sdk";

export async function spotifySearch(query: string) {
    try {
        const api = SpotifyApi.withClientCredentials(
            `c6661f4316dc4582ae6e4e7136a99b30`,
            `79d454f7b4564c2ebb0330397e555ef7`
        );

        const items = await api.search(query, ["album"]);

        return items

    } catch (error) {
        console.error("Error searching for albums:", error);
        throw error;
    }
}

