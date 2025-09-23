"use server"
import PlayButton from "@/components/play-button";
import { Button } from "@/components/ui/button";
import { Bell, Compass, GalleryVertical, User } from "lucide-react";
import Link from "next/link";
import { decrypt } from "@/lib/session";
import { cookies } from "next/headers";
import { getUnseen } from "@/app/actions/notifications";

export default async function Footer() {
    const cookie = (await cookies()).get('session')?.value
    const session = await decrypt(cookie)
    if (!session) return null;

    const unseenNotifications = await getUnseen()
    if (!unseenNotifications.success) return null;

    const items = [
        { href: "/feed", name: "feed", icon: <GalleryVertical /> },
        { href: "/explore", name: "explore", icon: <Compass /> },
        { href: "/log", name: "log", icon: <PlayButton /> },
        { href: "/notifications", name: "notifications", icon: <Bell /> },
        { href: "/profile", name: "profile", icon: <User /> },
    ]

    return (
        <footer className='text-[8pt] fixed bottom-0 left-0 w-full h-20 justify-center items-center' style={{ background: 'linear-gradient(180deg, #000 0%, #002F2F 100%)' }}>
            <div className='flex justify-between items-center h-full w-full mx-auto md:w-1/2 lg:w-1/2 xl:w-1/3'>
                {items.map((item) => {
                    return (
                        item.name === "/log" ? (
                            <Link key={item.href}
                                href={item.href}
                                className='rounded-full text-accent hover:opacity-80'
                            >
                                <PlayButton />
                            </Link>
                        ) : item.name === "/notifications" ? (
                            <Link key={item.href}
                                href={item.href}
                                className='relative w-20 h-20 rounded-full text-main hover:opacity-80'
                            >
                                <Button key={item.name}
                                    variant="link"
                                    asChild className='w-16 h-16 text-main'
                                >
                                    {item.icon}
                                </Button>
                                {unseenNotifications.data > 0 && (
                                    <span
                                        className="absolute text-center top-2 right-5 text-xs text-accent bg-red-500 w-4 h-4 rounded-full"
                                    >{unseenNotifications.data}</span>
                                )}
                            </Link>
                        ) : (
                            <Link key={item.href}
                                href={item.href}
                                className='w-20 h-20 rounded-full text-main hover:opacity-80'
                            >
                                <Button key={item.name}
                                    variant="link"
                                    asChild className='w-16 h-16 text-main'
                                >
                                    {item.icon}
                                </Button>
                            </Link>

                        )
                    )
                })}
            </div>
        </footer >
    )
}
