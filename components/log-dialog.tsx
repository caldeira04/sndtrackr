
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
    RadioGroup,
    RadioGroupItem,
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
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Textarea } from "./ui/textarea"
import { StarIcon } from "lucide-react"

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
        }[]
    }
}

const example = {
    "id": 209,
    "rating": 5,
    "albumImage": "https://i.scdn.co/image/ab67616d0000b273639fea4197e676cfe9512e04",
    "albumName": "Greatest Hits",
    "artistName": "The Notorious B.I.G.",
    "albumId": "5XqEf16OrHdmMoNS1b6WDg",
    "albumLink": "https://open.spotify.com/album/5XqEf16OrHdmMoNS1b6WDg",
    "year": 2007,
    "reviewText": "teasdasdga3eta",
    "createdAt": "2025-09-15T03:32:48.879Z",
    "userId": 1
}

const formSchema = z.object({
    rating: z.string(),
    reviewText: z.string()
        .optional()
})

export default function LogDialog({ album }: DialogProps) {
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            rating: "0",
            reviewText: ""

        }
    })

    function handleReview(data: z.infer<typeof formSchema>) {
        toast("You submitted the following values", {
            description: (
                <pre className="mt-2 w-[320px] rounded-md bg-neutral-950 p-4">
                    <code className="text-white">{JSON.stringify(data, null, 2)}</code>
                </pre>
            ),
        })
    }

    function eraseData() {
        toast.error("data erased")
    }

    return (
        <Dialog onOpenChange={eraseData}>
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
                                {album.artist} ({new Date(album.release_date).getFullYear()})
                            </CardDescription>
                        </div>
                    </CardHeader>
                </Card>
            </DialogTrigger>
            <DialogContent>
                <DialogTitle className="text-primary pb-2">log new album</DialogTitle>
                <div className="flex items-center gap-4">
                    <Image
                        src={album.images[0].url}
                        width={128}
                        height={128}
                        alt={`${album.name} cover art`}
                    />
                    <div className="flex flex-col">
                        <span className="opacity-50">{album.artist} ({new Date(album.release_date).getFullYear()})</span>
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
                                    <FormLabel className="text-primary">rating</FormLabel>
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
                                                            className={`h-6 w-6 transition-colors ${isActive ? "text-primary" : ""}`}
                                                            fill={isActive ? "#0FF" : "#FFF"}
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
                                    <FormLabel className="text-primary">write your review</FormLabel>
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
                            >submit</Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>

    )

}
