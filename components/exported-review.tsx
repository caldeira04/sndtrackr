"use client"
import { toPng } from "html-to-image"
import { StarIcon } from "lucide-react"
import { forwardRef, useImperativeHandle, useRef } from "react"

interface ExportedReviewProps {
    profileImage: string
    rating: number
    albumName: string
    artistName: string
    albumImage: string
    username: string
    year: number
}

export interface ExportedReviewHandle {
    exportImage: () => void
}

export const ExportedReview = forwardRef<ExportedReviewHandle, ExportedReviewProps>((
    { year, profileImage, rating, albumName, artistName, username, albumImage }: ExportedReviewProps, ref) => {
    const containerRef = useRef<HTMLDivElement>(null)

    const exportImage = async () => {
        if (!containerRef.current) return

        try {
            const dataUrl = await toPng(containerRef.current, { skipFonts: true })
            const newTab = window.open()

            if (newTab) {
                newTab.document.write(`<img src="${dataUrl}" />`)
            }
        } catch (err) {
            console.error(err)
        }
    }

    useImperativeHandle(ref, () => ({
        exportImage,
    }))

    return (
        <div ref={containerRef} className="bg-card flex flex-col items-center justify-center w-[540px] h-[880px] border-2">
            <div className="flex flex-col items-center justify-center gap-6 w-full">
                <div className="flex flex-col items-center font-bold gap-4">
                    <img
                        src={`/api/image-proxy?url=${encodeURIComponent(profileImage)}`}
                        alt="profile image"
                        crossOrigin="anonymous"
                        className="rounded-full object-cover w-20 h-20"
                    />
                    <h2>{username}</h2>
                </div>
                <img
                    crossOrigin="anonymous"
                    src={`/api/image-proxy?url=${encodeURIComponent(albumImage)}`}
                    alt="album cover"
                    width={(540 / 1.4)}
                    height={0} />
                <span className="font-bold text-center text-4xl">{albumName}</span>
                <span className="text-2xl">{artistName} ({year})</span>
                <div className="flex items-center">
                    {[...Array(5)].map((_, index) => (
                        <StarIcon
                            size={48}
                            key={index}
                            fill={rating <= index ? "#FFF" : "#0FF"}
                            className={rating <= index ? "text-white" : "text-primary"}
                        />
                    ))}
                </div>
                <h1 className="text-primary text-2xl">sndtrackr</h1>
            </div>
        </div>
    )

})

ExportedReview.displayName = "ExportedReview"
