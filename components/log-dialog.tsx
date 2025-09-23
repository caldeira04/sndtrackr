"use client"
import { formSchema } from "@/lib/validations/review"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import {
    RadioGroup
} from "@/components/ui/radio-group"
import Image from "next/image"
import {
    Card,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Textarea } from "./ui/textarea"
import { StarIcon } from "lucide-react"
import { useState } from "react"
import { Album } from "@/app/(in-app)/log/page"
import { createReview } from "@/app/actions/review"
import { useRouter } from "next/navigation"
import { getTranslation } from "@/lib/i18n/server"

interface DialogProps {
    album: {
        id: string
        name: string
        artists: {
            name: string
        }[]
        release_date: string
        images: {
            height: number
            url: string
            width: number
        }[],
        url: string
    }
}

export default function LogDialog({ album }: DialogProps) {
    const t = getTranslation()
    const router = useRouter()
    const [selected, setSelected] = useState<Album | null>(null)

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            rating: "0",
            reviewText: ""

        }
    })

    async function handleReview(data: z.infer<typeof formSchema>) {
        const formData = new FormData()
        formData.append('rating', data.rating)
        formData.append('reviewText', data.reviewText ?? "")

        if (!selected) return toast.error(t('log.error.notSelected'))

        const body = {
            albumId: selected.id,
            albumLink: selected.url,
            albumName: selected.name,
            artistName: selected.artists[0].name,
            albumImage: selected.images[0].url,
            year: new Date(selected.release_date).getFullYear()
        }

        try {
            const res = await createReview(formData, body)
            if (!res.success) {
                toast.error(JSON.stringify(res.errors, null, 2))
                return
            }
            toast.success(`${t('log.successStart')}${selected?.name}${t('log.successEnd')}`)
            router.push(res.redirect)
        } catch (error) {
            console.error(error)
        }
    }

    return (
        <Dialog onOpenChange={() => setSelected(album)}>
            <DialogTrigger asChild>
                <Card className="min-w-full p-0 border-0 bg-secondary">
                    <CardHeader className="flex items-center gap-4 pl-0">
                        <Image
                            src={album.images[0].url}
                            alt={`${album.name} cover art`}
                            width={256}
                            height={256}
                            className='object-cover h-32 w-32'
                        />
                        <div className="flex flex-col gap-2">
                            <CardTitle>
                                {album.name}
                            </CardTitle>
                            <CardDescription>
                                {album.artists[0].name} ({new Date(album.release_date).getFullYear()})
                            </CardDescription>
                        </div>
                    </CardHeader>
                </Card>
            </DialogTrigger>
            <DialogContent>
                <DialogTitle className="text-primary pb-2">{t('log.title')}</DialogTitle>
                <div className="flex items-center gap-4">
                    <Image
                        src={album.images[0].url}
                        width={128}
                        height={128}
                        alt={`${album.name} cover art`}
                    />
                    <div className="flex flex-col">
                        <span className="opacity-50">{album.artists[0].name} ({new Date(album.release_date).getFullYear()})</span>
                        <span>{album.name}</span>
                    </div>
                </div>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(handleReview)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="rating"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-primary">{t('log.rating')}</FormLabel>
                                    <FormControl>
                                        <RadioGroup
                                            onValueChange={field.onChange}
                                            defaultValue={String(field.value)}
                                            className="flex gap-0"
                                        >
                                            {[...Array(5)].map((_, _index) => {
                                                const ratingValue = _index + 1
                                                const isActive = ratingValue <= Number(field.value)

                                                return (
                                                    <button
                                                        key={_index}
                                                        type="button"
                                                        onClick={() => field.onChange(String(ratingValue))}
                                                        className="focus:outline-none"
                                                    >
                                                        <StarIcon
                                                            className={`h-6 w-6 transition-colors ${isActive ? "text-yellow-400" : ""}`}
                                                            fill={isActive ? "#fcc800" : "#FFF"}
                                                        />
                                                    </button>
                                                )
                                            })}

                                        </RadioGroup>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="reviewText"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-primary">{t('log.reviewText')}</FormLabel>
                                    <FormControl>
                                        <Textarea {...field} />
                                    </FormControl>
                                </FormItem>
                            )}

                        />
                        <DialogFooter className="w-full">
                            <Button
                                type="submit"
                                variant="default"
                                className="w-full"
                            >{t('log.submit')}</Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>

    )

}
