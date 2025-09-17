"use client"
import { ShareIcon } from "lucide-react"
import { Button } from "./ui/button"
import { toast } from "sonner"
import { deleteReview, editReview } from "@/app/actions/review"
import { useRouter } from "next/navigation"
import { useState } from "react"

export function ReviewButtons({ reviewId }: { reviewId: string }) {
    const [editing, setEditing] = useState(false)
    const router = useRouter()

    function handleDelete() {
        try {
            deleteReview(reviewId)
            toast("review deleted")
            router.push(`/profile`)

        } catch (error) {
            console.error(error)
            toast.error("error deleting review")
        }
    }

    function handleEdit() {
        try {
            const formData = new FormData()
            formData.append('rating', "0")
            formData.append('reviewText', "")
            editReview(formData)
            toast("review edited")
        } catch (error) {
            console.error(error)
        }
    }

    function handleShare() {
        toast("review shared")
    }

    return (
        <div className="flex gap-2 w-full justify-between">
            <Button variant="secondary" onClick={handleShare}>
                <ShareIcon />
            </Button>
            <div className="flex gap-2 justify-end">
                <Button variant="outline" onClick={() => setEditing(!editing)}>edit review</Button>
                <Button variant="destructive" onClick={handleDelete}>delete review</Button>
            </div>
        </div>
    )
}
