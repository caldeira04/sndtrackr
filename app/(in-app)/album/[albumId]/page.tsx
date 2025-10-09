"use server"
import { LogDialog } from "@/components/log-dialog"
import { Album } from "../../log/page"
import { fetchAlbum } from "@/app/actions/album"
import { getReviewsForAlbum } from "@/app/actions/review"
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import Image from "next/image"
import { getTranslation } from "@/lib/i18n/server"
import { FeedCard } from "@/components/feed-card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface Reviewimport {
    username: string
    profileImage: string
    createdAt: string
    rating: number
    reviewText: string
}

export default async function Page(props: { params: Promise<{ albumId: string }> }) {
    const t = getTranslation()
    const params = await props.params
    const album: Album = await fetchAlbum(params.albumId)
    const res = await getReviewsForAlbum(params.albumId)
    if (!res.success) {
        console.log("erro")
    }

    const reviews = await res.data

    console.log(album)

    return (
        <div className="w-full flex flex-col gap-4 pb-24">
            <h2 className="text-primary">informações do álbum</h2>
            <div className="w-full flex flex-col items-center gap-4">
                <div className="flex flex-col items-center gap-4 w-1/2">
                    <Image alt={`${album.name} cover art`} src={album.images[0].url} width={album.images[0].width} height={album.images[0].height} className="w-72 h-72" />
                    <h2 className="font-bold text-2xl">{album.name}</h2>
                    <h3 className="text-xl">{album.artists[0].name} ({album.release_date.split("-").at(0)})</h3>
                </div>
                <Link className="w-full text-center" href={album.url}>
                    <Button variant="link">abrir no spotify</Button>
                </Link>
                <LogDialog album={album} />
            </div>
            <h2 className="text-primary">reviews de outros usuários</h2>
            <div className="flex flex-col gap-4">
                {reviews && reviews.map((r) => (
                    <FeedCard
                        key={r.id}
                        id={String(r.id)}
                        username={r.user!.username}
                        createdAt={r.createdAt}
                        profileImage={r.user!.profileImage ?? "https://placehold.jp/150x150.png"}
                        rating={r.rating}
                        role={r.user!.role}
                        reviewText={r.reviewText ?? ""}

                    />
                ))}
            </div>
        </div>

    )

}
