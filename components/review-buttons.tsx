"use client"
import { ShareIcon } from "lucide-react"
import { Button } from "./ui/button"
import { toast } from "sonner"

export function ReviewButtons() {
    function handleDelete() {
        toast("review deleted")
    }

    function handleEdit() {
        toast("review edited")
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
                <Button variant="outline" onClick={handleEdit}>edit review</Button>
                <Button variant="destructive" onClick={handleDelete}>delete review</Button>
            </div>
        </div>
    )
}
