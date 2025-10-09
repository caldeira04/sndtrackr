import { NextRequest, NextResponse } from "next/server";

let cachedToken: string | null = null
let tokenExpiry = 0

export async function getToken() {
    const now = Date.now()

    if (cachedToken && now < tokenExpiry) {
        return cachedToken
    }

    const tokenRes = await fetch("https://accounts.spotify.com/api/token", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            Authorization: "Basic " +
                Buffer.from(
                    `${process.env.SPOTIFY_CLIENT_ID}:${process.env.SPOTIFY_CLIENT_SECRET}`).toString('base64')
        },
        body: "grant_type=client_credentials"
    })

    const tokenData = await tokenRes.json()
    cachedToken = tokenData.access_token
    tokenExpiry = now + tokenData.expires_in * 7 * 24 * 60 * 60 * 1000

    return cachedToken
}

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
