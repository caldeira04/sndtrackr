"use client"
import { useRouter } from "next/navigation";
import { Button } from "./ui/button";
import { ArrowLeft } from "lucide-react";

export default function BackButton() {
    const router = useRouter()

    return (
        <Button className="hover:cursor-pointer" onClick={router.back} variant="link">
            <ArrowLeft /> retornar à página anterior
        </Button>
    )
}
