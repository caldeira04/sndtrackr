"use client"
import { Button } from "@/components/ui/button"
import { toast } from "sonner";
import { EditDialog } from "../account-dialog";

interface CardProps {
    isSelf: boolean;
    role: string;
}

export default function Buttons({ isSelf, role }: CardProps) {

    function handleFollow() {
        toast.success("successfully followed user")
    }

    return (
        <div>
            {isSelf ? (
                <div className="flex flex-col gap-2 w-full">
                    <EditDialog />
                </div>
            ) : (
                <Button
                    variant="outline"
                    onClick={handleFollow}
                >
                    follow
                </Button>
            )}
        </div>
    )
}
