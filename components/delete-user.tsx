"use client"
import { useState } from "react";
import { Button } from "@/components/ui/button"
import { deleteUser } from "@/app/actions/users";
import { toast } from "sonner";

interface Props {
    userId: string
}

export default function DeleteUserButton({ userId }: Props) {
    const [isDeleting, setIsDeleting] = useState<boolean>(false)

    async function handleDelete(userId: string) {
        const res = await deleteUser(userId)
        if (!res.success) {
            toast.error("erro ao excluir usuário")
        }
        toast.success(`usuário deletado com sucesso: ${res.deletedUser}`)
    }

    return (
        <Button variant="destructive" onClick={
            isDeleting
                ? () => handleDelete(userId)
                : () => setIsDeleting(true)
        }
            className="w-40 transition-colors duration-300"
        >
            <span className="block transition-opacity duration-300">
                {isDeleting ? (
                    "confirm delete"
                ) : (
                    "delete user"
                )}
            </span>
        </Button>
    )


}
