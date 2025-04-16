export interface Post {
    id: number
    rating: number
    albumImage: string
    albumName: string
    artistName: string
    year: number
    reviewText: string
    createdAt: string
    user?: {
      id: number
      username: string
      profileImage: string
    }
  }

  export interface Album {
    id: number
    name: string
    artist: string
    year: number
    images: { height: number, url: string, width: number }[]
  }

  export interface FollowUser {
    id: number
    username: string
    profileImage: string
  }