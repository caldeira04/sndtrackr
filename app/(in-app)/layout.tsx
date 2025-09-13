"use client"

import PlayButton from "@/components/play-button";
import { Button } from "@/components/ui/button";
import { Bell, Compass, GalleryVertical, User } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";

export default function InAppLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    const router = useRouter();
    const pathname = usePathname();

    const items = [
        { name: "feed", icon: <GalleryVertical /> },
        { name: "explore", icon: <Compass /> },
        { name: "log", icon: <PlayButton /> },
        { name: "notifications", icon: <Bell /> },
        { name: "profile", icon: <User /> },
    ]

    return (
        <div className="h-screen w-1/2 m-auto flex flex-col items-center">
            <header className="my-4">
                <h1
                    className="text-4xl"
                >
                    sndtrackr
                </h1>
                <p className="text-center opacity-50">beta</p>
            </header>
            {children}
            <footer className=' text-[8pt] fixed bottom-0 left-0 w-full h-20 justify-center items-center' style={{ background: 'linear-gradient(180deg, #000 0%, #002F2F 100%)' }}>
                <div className='flex justify-between items-center h-full w-full mx-auto md:w-1/2 lg:w-1/2 xl:w-1/3'>
                    {items.map((item) => (
                        item.name === "log" ? (
                            <Link key={item.name}
                                href={`/${item.name}`}
                                className='hover:cursor-pointer w-20 h-20 rounded-full text-accent hover:opacity-80'
                            >
                                {item.icon}
                            </Link>
                        ) : item.name === "profile" ? (
                            <Button key={item.name}
                                variant={`${item.name === pathname.split("/")[1] ? "outline" : "link"}`}
                                asChild className='hover:cursor-pointer w-16 h-16 text-main'
                                onClick={() => router.push(`/${item.name}/${localStorage.getItem("username")}`)}
                            >
                                {item.icon}
                            </Button>
                        ) : (
                            <Button key={item.name}
                                variant={`${item.name === pathname.split("/")[1] ? "outline" : "link"}`}
                                asChild className='hover:cursor-pointer w-16 h-16 text-main'
                                onClick={() => router.push(`/${item.name}`)}
                            >
                                {item.icon}
                            </Button>


                        )
                    ))}
                </div>
            </footer >
        </div>
    )
}
