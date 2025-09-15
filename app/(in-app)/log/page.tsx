"use client"

import LogDialog from "@/components/log-dialog"
import { Input } from "@/components/ui/input"

interface Album {
    id: string
    name: string
    artist: string
    year: number
    images: {
        height: number
        url: string
        width: number
    }[]
    url: string
}

const albums: Album[] = [
    {
        "id": "5XqEf16OrHdmMoNS1b6WDg",
        "name": "Greatest Hits",
        "artist": "The Notorious B.I.G.",
        "year": 2007,
        "images": [
            {
                "height": 640,
                "url": "https://i.scdn.co/image/ab67616d0000b273639fea4197e676cfe9512e04",
                "width": 640
            },
            {
                "height": 300,
                "url": "https://i.scdn.co/image/ab67616d00001e02639fea4197e676cfe9512e04",
                "width": 300
            },
            {
                "height": 64,
                "url": "https://i.scdn.co/image/ab67616d00004851639fea4197e676cfe9512e04",
                "width": 64
            }
        ],
        "url": "https://open.spotify.com/album/5XqEf16OrHdmMoNS1b6WDg"
    },
    {
        "id": "2HTbQ0RHwukKVXAlTmCZP2",
        "name": "Ready to Die (The Remaster)",
        "artist": "The Notorious B.I.G.",
        "year": 1994,
        "images": [
            {
                "height": 640,
                "url": "https://i.scdn.co/image/ab67616d0000b2730f51e29700232d57fe8a0830",
                "width": 640
            },
            {
                "height": 300,
                "url": "https://i.scdn.co/image/ab67616d00001e020f51e29700232d57fe8a0830",
                "width": 300
            },
            {
                "height": 64,
                "url": "https://i.scdn.co/image/ab67616d000048510f51e29700232d57fe8a0830",
                "width": 64
            }
        ],
        "url": "https://open.spotify.com/album/2HTbQ0RHwukKVXAlTmCZP2"
    },
    {
        "id": "5UI2X5VAmgu9xrlXDd5U7B",
        "name": "The Notorious Byrd Brothers",
        "artist": "The Byrds",
        "year": 1968,
        "images": [
            {
                "height": 640,
                "url": "https://i.scdn.co/image/ab67616d0000b2733031db0d7e0e45cd40b0e07c",
                "width": 640
            },
            {
                "height": 300,
                "url": "https://i.scdn.co/image/ab67616d00001e023031db0d7e0e45cd40b0e07c",
                "width": 300
            },
            {
                "height": 64,
                "url": "https://i.scdn.co/image/ab67616d000048513031db0d7e0e45cd40b0e07c",
                "width": 64
            }
        ],
        "url": "https://open.spotify.com/album/5UI2X5VAmgu9xrlXDd5U7B"
    },
    {
        "id": "7dRdaGSxgcBdJnrOviQRuB",
        "name": "Life After Death (2014 Remastered Edition)",
        "artist": "The Notorious B.I.G.",
        "year": 1997,
        "images": [
            {
                "height": 640,
                "url": "https://i.scdn.co/image/ab67616d0000b273fde79b88e2a659c394c5ae30",
                "width": 640
            },
            {
                "height": 300,
                "url": "https://i.scdn.co/image/ab67616d00001e02fde79b88e2a659c394c5ae30",
                "width": 300
            },
            {
                "height": 64,
                "url": "https://i.scdn.co/image/ab67616d00004851fde79b88e2a659c394c5ae30",
                "width": 64
            }
        ],
        "url": "https://open.spotify.com/album/7dRdaGSxgcBdJnrOviQRuB"
    },
    {
        "id": "3xXwaj6hVwx0pnLtMCHZdC",
        "name": "Notorious (Deluxe Edition)",
        "artist": "Duran Duran",
        "year": 1986,
        "images": [
            {
                "height": 640,
                "url": "https://i.scdn.co/image/ab67616d0000b273b98f079b89d186cb18c52dc3",
                "width": 640
            },
            {
                "height": 300,
                "url": "https://i.scdn.co/image/ab67616d00001e02b98f079b89d186cb18c52dc3",
                "width": 300
            },
            {
                "height": 64,
                "url": "https://i.scdn.co/image/ab67616d00004851b98f079b89d186cb18c52dc3",
                "width": 64
            }
        ],
        "url": "https://open.spotify.com/album/3xXwaj6hVwx0pnLtMCHZdC"
    },
    {
        "id": "1C3I7LjJaNnY5VQE59iWtb",
        "name": "The Notorious K.I.M.",
        "artist": "Lil' Kim",
        "year": 2000,
        "images": [
            {
                "height": 640,
                "url": "https://i.scdn.co/image/ab67616d0000b2730d55540b8d0c5a5c2fedec98",
                "width": 640
            },
            {
                "height": 300,
                "url": "https://i.scdn.co/image/ab67616d00001e020d55540b8d0c5a5c2fedec98",
                "width": 300
            },
            {
                "height": 64,
                "url": "https://i.scdn.co/image/ab67616d000048510d55540b8d0c5a5c2fedec98",
                "width": 64
            }
        ],
        "url": "https://open.spotify.com/album/1C3I7LjJaNnY5VQE59iWtb"
    },
    {
        "id": "37pqxCN5TmoEc26GWYvol4",
        "name": "NOTORIOUS Music From and Inspired by the Original Motion Picture",
        "artist": "Various Artists",
        "year": 2009,
        "images": [
            {
                "height": 640,
                "url": "https://i.scdn.co/image/ab67616d0000b2733301a0c4e0c8c5e8c331e1d6",
                "width": 640
            },
            {
                "height": 300,
                "url": "https://i.scdn.co/image/ab67616d00001e023301a0c4e0c8c5e8c331e1d6",
                "width": 300
            },
            {
                "height": 64,
                "url": "https://i.scdn.co/image/ab67616d000048513301a0c4e0c8c5e8c331e1d6",
                "width": 64
            }
        ],
        "url": "https://open.spotify.com/album/37pqxCN5TmoEc26GWYvol4"
    },
    {
        "id": "0XDQSfVgj5DM0P6w9qKQqP",
        "name": "Notorious",
        "artist": "Duran Duran",
        "year": 1986,
        "images": [
            {
                "height": 640,
                "url": "https://i.scdn.co/image/ab67616d0000b27302c0cf5dde3badcd9825f8c4",
                "width": 640
            },
            {
                "height": 300,
                "url": "https://i.scdn.co/image/ab67616d00001e0202c0cf5dde3badcd9825f8c4",
                "width": 300
            },
            {
                "height": 64,
                "url": "https://i.scdn.co/image/ab67616d0000485102c0cf5dde3badcd9825f8c4",
                "width": 64
            }
        ],
        "url": "https://open.spotify.com/album/0XDQSfVgj5DM0P6w9qKQqP"
    },
    {
        "id": "6uMVAiciTpTyrQn5QJDPJM",
        "name": "Life After Death (2014 Remaster)",
        "artist": "The Notorious B.I.G.",
        "year": 1997,
        "images": [
            {
                "height": 640,
                "url": "https://i.scdn.co/image/ab67616d0000b273e23b9fcd567ce9f9e58af7b9",
                "width": 640
            },
            {
                "height": 300,
                "url": "https://i.scdn.co/image/ab67616d00001e02e23b9fcd567ce9f9e58af7b9",
                "width": 300
            },
            {
                "height": 64,
                "url": "https://i.scdn.co/image/ab67616d00004851e23b9fcd567ce9f9e58af7b9",
                "width": 64
            }
        ],
        "url": "https://open.spotify.com/album/6uMVAiciTpTyrQn5QJDPJM"
    },
    {
        "id": "3uf9DJa3UQKSCa8JDJo97m",
        "name": "Notorious",
        "artist": "Malaa",
        "year": 2016,
        "images": [
            {
                "height": 640,
                "url": "https://i.scdn.co/image/ab67616d0000b273cb22b8036d4af115d16001f8",
                "width": 640
            },
            {
                "height": 300,
                "url": "https://i.scdn.co/image/ab67616d00001e02cb22b8036d4af115d16001f8",
                "width": 300
            },
            {
                "height": 64,
                "url": "https://i.scdn.co/image/ab67616d00004851cb22b8036d4af115d16001f8",
                "width": 64
            }
        ],
        "url": "https://open.spotify.com/album/3uf9DJa3UQKSCa8JDJo97m"
    },
    {
        "id": "2M6rjUsC2T3KJ8Ku2uTTQG",
        "name": "Duets: The Final Chapter",
        "artist": "The Notorious B.I.G.",
        "year": 2005,
        "images": [
            {
                "height": 640,
                "url": "https://i.scdn.co/image/ab67616d0000b273373970875cab6dc30b36f10c",
                "width": 640
            },
            {
                "height": 300,
                "url": "https://i.scdn.co/image/ab67616d00001e02373970875cab6dc30b36f10c",
                "width": 300
            },
            {
                "height": 64,
                "url": "https://i.scdn.co/image/ab67616d00004851373970875cab6dc30b36f10c",
                "width": 64
            }
        ],
        "url": "https://open.spotify.com/album/2M6rjUsC2T3KJ8Ku2uTTQG"
    },
    {
        "id": "7zg9ZSOQtYLjWnvSawflg6",
        "name": "Born Again",
        "artist": "The Notorious B.I.G.",
        "year": 1999,
        "images": [
            {
                "height": 640,
                "url": "https://i.scdn.co/image/ab67616d0000b273a136f71553f34d930b43f7bb",
                "width": 640
            },
            {
                "height": 300,
                "url": "https://i.scdn.co/image/ab67616d00001e02a136f71553f34d930b43f7bb",
                "width": 300
            },
            {
                "height": 64,
                "url": "https://i.scdn.co/image/ab67616d00004851a136f71553f34d930b43f7bb",
                "width": 64
            }
        ],
        "url": "https://open.spotify.com/album/7zg9ZSOQtYLjWnvSawflg6"
    },
    {
        "id": "6zJ7mT53nFoMbtOgkPuRpD",
        "name": "Notorious",
        "artist": "Adelitas Way",
        "year": 2017,
        "images": [
            {
                "height": 640,
                "url": "https://i.scdn.co/image/ab67616d0000b2735881647e31a1e6da929a0c4b",
                "width": 640
            },
            {
                "height": 300,
                "url": "https://i.scdn.co/image/ab67616d00001e025881647e31a1e6da929a0c4b",
                "width": 300
            },
            {
                "height": 64,
                "url": "https://i.scdn.co/image/ab67616d000048515881647e31a1e6da929a0c4b",
                "width": 64
            }
        ],
        "url": "https://open.spotify.com/album/6zJ7mT53nFoMbtOgkPuRpD"
    },
    {
        "id": "1WBZyULtlANBKed7Zf9cDP",
        "name": "Greatest Hits",
        "artist": "2Pac",
        "year": 1998,
        "images": [
            {
                "height": 640,
                "url": "https://i.scdn.co/image/ab67616d0000b273d81a092eb373ded457d94eec",
                "width": 640
            },
            {
                "height": 300,
                "url": "https://i.scdn.co/image/ab67616d00001e02d81a092eb373ded457d94eec",
                "width": 300
            },
            {
                "height": 64,
                "url": "https://i.scdn.co/image/ab67616d00004851d81a092eb373ded457d94eec",
                "width": 64
            }
        ],
        "url": "https://open.spotify.com/album/1WBZyULtlANBKed7Zf9cDP"
    },
    {
        "id": "4yRWLzo76OxQvj2FLoBe45",
        "name": "Notorious B.I.G.",
        "artist": "Biggie Smalls",
        "year": 1994,
        "images": [
            {
                "height": 640,
                "url": "https://i.scdn.co/image/ab67616d0000b2739ce37e6a763e525fa62ea813",
                "width": 640
            },
            {
                "height": 300,
                "url": "https://i.scdn.co/image/ab67616d00001e029ce37e6a763e525fa62ea813",
                "width": 300
            },
            {
                "height": 64,
                "url": "https://i.scdn.co/image/ab67616d000048519ce37e6a763e525fa62ea813",
                "width": 64
            }
        ],
        "url": "https://open.spotify.com/album/4yRWLzo76OxQvj2FLoBe45"
    },
    {
        "id": "6vXTjAM0vg2zxU7bFSMxIs",
        "name": "Notorious",
        "artist": "Confederate Railroad",
        "year": 1994,
        "images": [
            {
                "height": 640,
                "url": "https://i.scdn.co/image/ab67616d0000b273a7f4d9f35b03e06b731daf41",
                "width": 640
            },
            {
                "height": 300,
                "url": "https://i.scdn.co/image/ab67616d00001e02a7f4d9f35b03e06b731daf41",
                "width": 300
            },
            {
                "height": 64,
                "url": "https://i.scdn.co/image/ab67616d00004851a7f4d9f35b03e06b731daf41",
                "width": 64
            }
        ],
        "url": "https://open.spotify.com/album/6vXTjAM0vg2zxU7bFSMxIs"
    },
    {
        "id": "0Y2G7k6Znc8iiYP7xiIADr",
        "name": "Music Inspired By Biggie: I Got A Story To Tell",
        "artist": "The Notorious B.I.G.",
        "year": 2021,
        "images": [
            {
                "height": 640,
                "url": "https://i.scdn.co/image/ab67616d0000b273fc0a9cfb0b4d224cda4db6fe",
                "width": 640
            },
            {
                "height": 300,
                "url": "https://i.scdn.co/image/ab67616d00001e02fc0a9cfb0b4d224cda4db6fe",
                "width": 300
            },
            {
                "height": 64,
                "url": "https://i.scdn.co/image/ab67616d00004851fc0a9cfb0b4d224cda4db6fe",
                "width": 64
            }
        ],
        "url": "https://open.spotify.com/album/0Y2G7k6Znc8iiYP7xiIADr"
    },
    {
        "id": "2ymwUMeW3BySLhKNp8UQZ3",
        "name": "Ready to Die (The Remaster; 2015 Remaster)",
        "artist": "The Notorious B.I.G.",
        "year": 1994,
        "images": [
            {
                "height": 640,
                "url": "https://i.scdn.co/image/ab67616d0000b273dde04ab1a3c256602de5b2e7",
                "width": 640
            },
            {
                "height": 300,
                "url": "https://i.scdn.co/image/ab67616d00001e02dde04ab1a3c256602de5b2e7",
                "width": 300
            },
            {
                "height": 64,
                "url": "https://i.scdn.co/image/ab67616d00004851dde04ab1a3c256602de5b2e7",
                "width": 64
            }
        ],
        "url": "https://open.spotify.com/album/2ymwUMeW3BySLhKNp8UQZ3"
    },
    {
        "id": "2yDwwjGzGEcyJMEJuCNyiP",
        "name": "Greatest Hits",
        "artist": "The Notorious B.I.G.",
        "year": 2007,
        "images": [
            {
                "height": 640,
                "url": "https://i.scdn.co/image/ab67616d0000b273f7a29d6fe5d39ec9313a19cb",
                "width": 640
            },
            {
                "height": 300,
                "url": "https://i.scdn.co/image/ab67616d00001e02f7a29d6fe5d39ec9313a19cb",
                "width": 300
            },
            {
                "height": 64,
                "url": "https://i.scdn.co/image/ab67616d00004851f7a29d6fe5d39ec9313a19cb",
                "width": 64
            }
        ],
        "url": "https://open.spotify.com/album/2yDwwjGzGEcyJMEJuCNyiP"
    },
    {
        "id": "6gW08XWRBd2Wnszyo5ZI6l",
        "name": "Life After Death (25th Anniversary Super Deluxe Edition)",
        "artist": "The Notorious B.I.G.",
        "year": 2022,
        "images": [
            {
                "height": 640,
                "url": "https://i.scdn.co/image/ab67616d0000b2737bfe9b5f27ecb5d2e2626f32",
                "width": 640
            },
            {
                "height": 300,
                "url": "https://i.scdn.co/image/ab67616d00001e027bfe9b5f27ecb5d2e2626f32",
                "width": 300
            },
            {
                "height": 64,
                "url": "https://i.scdn.co/image/ab67616d000048517bfe9b5f27ecb5d2e2626f32",
                "width": 64
            }
        ],
        "url": "https://open.spotify.com/album/6gW08XWRBd2Wnszyo5ZI6l"
    }
]

export default function Log() {
    function handleSearch(e: React.ChangeEvent<HTMLInputElement>) {
        setTimeout(() => {
            console.log(e.target.value)
        }, 1000)
    }

    return (
        <div className="w-full flex flex-col gap-4 pb-24">
            <h2 className="text-primary">search for other users</h2>
            <Input
                placeholder="search"
                onChange={handleSearch}
            />
            {albums.map((album) => (
                <LogDialog
                    key={album.id}
                    album={album}
                />
            ))}
        </div>
    )
}
