"use client"
import { ShareIcon } from "lucide-react"
import { Button } from "./ui/button"
import { toast } from "sonner"
import { deleteReview } from "@/app/actions/review"
import { useRouter } from "next/navigation"

export function ReviewButtons({ reviewId }: { reviewId: string }) {
    const router = useRouter()

    function handleDelete() {
        try {
            deleteReview(reviewId)
            toast("review deleted successfully.")
            router.push(`/profile`)

        } catch (error) {
            console.error(error)
            toast.error("error deleting review.")
        }
    }

    function handleEdit() {
        toast.error("work in progress!")
        //     try {
        //         const formData = new FormData()
        //         formData.append('rating', "0")
        //         formData.append('reviewText', "")
        //         editReview(formData, reviewId)
        //         toast("review edited")
        //     } catch (error) {
        //         console.error(error)
        //     }
    }

    function handleShare() {
        toast.error("work in progress!")
    }

    return (
        <div className="flex gap-2 w-full justify-between">
            <Button variant="secondary" onClick={handleShare}>
                <ShareIcon />
            </Button>
            <div className="flex gap-2 justify-end">
                <Button variant="outline" onClick={handleEdit}>edit review</Button>
                <Button variant="destructive" onClick={handleDelete}>delete review</Button>
            </div>
        </div>
    )
}
