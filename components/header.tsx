"use client"
import { EllipsisIcon, Languages, LogOutIcon } from "lucide-react"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { Button } from "./ui/button"
import { toast } from "sonner"
import { deleteSession } from "@/app/actions/session"
import { getTranslation } from "@/lib/i18n/server"

interface HeaderProps {
    children: React.ReactNode
}

export default function Header({ children }: HeaderProps) {
    const t = getTranslation()

    function handleLogout() {
        deleteSession()
        toast.success(t('profile.logoff'))
    }

    return (
        <div className="m-0 p-0 w-full flex justify-between items-center">
            {children}
            <Popover>
                <PopoverTrigger asChild>
                    <Button variant="outline">
                        <EllipsisIcon />
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="flex flex-col gap-2 p-0 border-0">
                    <Button
                        variant="ghost"
                        type="button"
                        className="w-full justify-start items-center"
                        onClick={handleLogout}
                    >
                        <span><LogOutIcon /></span>
                        <span>{t('profile.logout')}</span>
                    </Button>
                </PopoverContent>
            </Popover>
        </div>
    )
}
