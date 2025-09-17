import { SpotifyApi } from "@spotify/web-api-ts-sdk";

export async function spotifySearch(query: string) {
    try {
        const api = SpotifyApi.withClientCredentials(
            `${process.env.SPOTIFY_CLIENT_ID}`,
            `${process.env.SPOTIFY_CLIENT_SECRET}`
        );

        const items = await api.search(query, ["album"]);

        return items.albums.items.map((item) => ({
            id: item.id,
            name: item.name,
            artist: item.artists[0].name,
            year: new Date(item.release_date).getFullYear(),
            images: item.images,
            url: item.external_urls.spotify,
        }));
    } catch (error) {
        console.error("Error searching for albums:", error);
        throw error;
    }
}

