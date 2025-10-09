import { getToken } from "@/app/actions/spotify-token";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url)
    const query = searchParams.get("q")
    const accessToken = await getToken()

    if (!query) {
        return NextResponse.json({ error: "No query provided" }, { status: 400 })
    }

    const res = await fetch(`
                            https://api.spotify.com/v1/search?q=${encodeURIComponent(query)}&type=album&offset=0
                            `, {
        headers: {
            Authorization: `Bearer ${accessToken}`
        }
    })

    const data = await res.json()
    return NextResponse.json(data.albums.items)
}
