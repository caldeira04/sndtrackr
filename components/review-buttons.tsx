"use client"
import { ShareIcon } from "lucide-react"
import { Button } from "./ui/button"
import { toast } from "sonner"
import { deleteReview } from "@/app/actions/review"
import { useRouter } from "next/navigation"
import { RefObject, useState } from "react"
import { ExportedReviewHandle } from "./exported-review"

interface ReviewButtonsProps {
    reviewId: string;
    reviewRef?: RefObject<ExportedReviewHandle | null>;
}

export function ReviewButtons({ reviewId, reviewRef }: ReviewButtonsProps) {
    const router = useRouter()
    const [isDeleting, setIsDeleting] = useState<boolean>(false)

    function handleDelete() {
        if (isDeleting) {
            try {
                deleteReview(reviewId)
                toast("review deleted successfully.")
                router.push(`/profile`)

            } catch (error) {
                console.error(error)
                toast.error("error deleting review.")
            }
        } else {
            setIsDeleting(!isDeleting)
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
        reviewRef?.current?.exportImage()
    }

    return (
        <div className="flex gap-2 w-full justify-between">
            <Button variant="secondary" onClick={handleShare}>
                <ShareIcon />
            </Button>
            <div className="flex gap-2 justify-end">
                <Button variant="outline" onClick={handleEdit}>edit review</Button>
                <Button variant="destructive" onClick={handleDelete}>
                    {isDeleting ? "confirm delete?" : "delete review"}
                </Button>
            </div>
        </div >
    )
}
