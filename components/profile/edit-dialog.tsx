import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogClose,
} from "@/components/ui/dialog"
import { Button } from "../ui/button"

export default function EditDialog() {
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="default" className="w-full">
                    edit profile
                </Button>
            </DialogTrigger>
            <DialogContent className="w-full">
                <DialogHeader>
                    <DialogTitle>Edit Profile</DialogTitle>
                    <DialogDescription>
                        Make changes to your profile here. Click save when you are done.
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter className="flex w-full items-center justify-between">
                    <DialogClose asChild>
                        <Button variant="secondary">cancel</Button>
                    </DialogClose>
                    <Button variant="default">save</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
