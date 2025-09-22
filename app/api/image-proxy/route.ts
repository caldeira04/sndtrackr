import { NextResponse, NextRequest } from "next/server"

export async function GET(req: NextRequest) {
    try {
        const url = req.nextUrl.searchParams.get("url")
        if (!url) throw new Error("No url provided")

        const res = await fetch(url)
        if (!res.ok) throw new Error("Failed to fetch image")

        const arrayBuffer = await res.arrayBuffer()
        const contentType = res.headers.get("Content-Type") || "image/png"

        return new NextResponse(arrayBuffer, {
            status: 200,
            headers: {
                "Content-Type": contentType,
                "Access-Control-Allow-Origin": "*",
            }
        })
    } catch (err) {
        console.error(err)
        return NextResponse.json({ error: "error" }, { status: 500 })
    }
}
