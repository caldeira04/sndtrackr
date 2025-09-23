"use client"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { toPng } from "html-to-image"
import { ShareIcon, StarIcon } from "lucide-react"
import { useRef, useState } from "react"
import { Button } from "./ui/button"
import Image from "next/image"
import Link from "next/link"

interface ExportedReviewProps {
    profileImage: string
    rating: number
    albumName: string
    artistName: string
    albumImage: string
    username: string
    year: number
}

export function ExportedReview({ year, profileImage, rating, albumName, artistName, username, albumImage }: ExportedReviewProps) {
    const containerRef = useRef<HTMLDivElement>(null)
    const [src, setSrc] = useState("")

    const exportImage = async () => {
        if (!containerRef.current) return

        try {
            const dataUrl = await toPng(containerRef.current,
                {
                    skipFonts: true,
                    fontEmbedCSS: `@import url('https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap')`
                })
            setSrc(dataUrl)

        } catch (err) {
            console.error(err)
        }
    }

    return (
        <>
            <div style={{ position: "absolute", left: "-9999px", top: "-9999px", fontFamily: "Inter, sans-serif" }}>
                <div ref={containerRef} className="bg-card py-[250px] px-[150px] justify-between flex flex-col items-center w-[1080px] h-[1920px] border-x-2">
                    <Image
                        src={profileImage}
                        alt="profile image"
                        width={96}
                        height={96}
                        className="rounded-md object-cover w-42 h-42"
                    />
                    <Image
                        src={albumImage}
                        alt="album cover"
                        width={540}
                        height={540}
                        className="rounded-md object-cover"
                    />
                    <h2 className={`text-center font-bold
                        ${albumName.length < 25
                            ? "text-7xl"
                            : albumName.length < 35 ?
                                "text-6xl"
                                : "text-5xl"}
                        `}>{albumName}</h2>
                    <h2 className="text-center text-5xl">{artistName} ({year})</h2>
                    <div className="flex items-center">
                        {[...Array(5)].map((_, index) => (
                            <StarIcon
                                size={84}
                                key={index}
                                fill={rating <= index ? "#FFF" : "#fcc800"}
                                className={rating <= index ? "text-white" : "text-yellow-400"}
                            />
                        ))}
                    </div>
                    <h1 className="text-primary font-bold text-4xl">sndtrackr</h1>
                </div>
            </div>
            <Dialog>
                <DialogTrigger asChild>
                    <Button variant="secondary" onClick={exportImage}>
                        <ShareIcon />
                    </Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>card exportado</DialogTitle>
                        <DialogDescription>salve a imagem e compartilhe!</DialogDescription>
                    </DialogHeader>
                    {src &&
                        <img src={src} alt="exported review" className="border-1" />
                    }
                    <DialogFooter>
                        <Button asChild>
                            <Link download={`${albumName} - ${artistName} (${year}) - sndtrackr.png`} href={src}>
                                <ShareIcon />
                                baixar imagem
                            </Link>
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    )
}
