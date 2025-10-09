import { Album } from "../(in-app)/log/page"
import { getToken } from "../api/spotify/search/route"

export async function fetchAlbum(query: string) {

    const accessToken = await getToken()
    const res = await fetch(`https://api.spotify.com/v1/albums/${encodeURIComponent(query)}`, {
        headers: {
            Authorization: `Bearer ${accessToken}`,
        },
    })

    const album = await res.json()

    const mappedAlbum: Album = {
        id: album.id,
        name: album.name,
        artists: album.artists,
        release_date: album.release_date,
        images: album.images,
        url: album.external_urls.spotify,
    }

    return mappedAlbum

}
