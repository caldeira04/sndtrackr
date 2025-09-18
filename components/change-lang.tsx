"use client"

import { Languages } from "lucide-react";
import { US, BR } from 'country-flag-icons/react/3x2'
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { Button } from "./ui/button";
// import { changeLang } from "@/app/actions/change-lang";
import { toast } from "sonner";

export default function ChangeLang() {
    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button variant="outline" className="self-end">
                    <Languages />
                </Button>
            </PopoverTrigger>
            <PopoverContent className="flex w-32 flex-col gap-2 p-1 border-0">
                <Button
                    variant="ghost"
                    type="button"
                    className="justify-start items-center"
                    onClick={() => toast.error("não implementado!")}
                >
                    <BR />
                    <span>português</span>
                </Button>
                <Button
                    variant="ghost"
                    type="button"
                    className="justify-start items-center"
                    onClick={() => toast.error("work in progress!")}
                >
                    <US />
                    <span>english</span>
                </Button>
            </PopoverContent>
        </Popover>
    )
}
