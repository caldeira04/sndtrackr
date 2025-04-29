
export interface Post {
  id: number
  rating: number
  albumImage: string
  albumName: string
  albumLink: string
  artistName: string
  year: number
  reviewText: string
  createdAt: string
  user?: {
    id: number
    username: string
    profileImage: string
    isAdmin: boolean
  }
}
export interface PostDraft {
  id?: number
  rating?: number
  albumImage?: string
  albumName?: string
  albumLink?: string
  artistName?: string
  year?: number
  reviewText?: string
  createdAt?: string
  user?: {
    id: number
    username: string
    profileImage: string
    isAdmin: boolean
  }
}


export interface Album {
  id: number
  name: string
  url: string
  artist: string
  year: number
  images: { height: number, url: string, width: number }[]
}

export interface FollowUser {
  id: number | null
  username: string | null
  profileImage: string
}

interface User {
  id: number
  username: string
  email: string
  actualName: string
  profileImage: string
  following: number
  followers: number
  totalReviews: number
  averageGrade: number
  bio?: string
  posts: Post[]
  isAdmin: boolean
  createdAt: string
}

interface Notification {
  id: number
  type: string
  message: string
  fromUser: {
    id: number
    username: string
    profileImage: string
  }
  seen: boolean
  createdAt: string
}
