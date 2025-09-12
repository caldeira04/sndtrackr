import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    /* config options here */
    images: {
        remotePatterns: [
            {
                hostname: "res.cloudinary.com"
            },
            {
                hostname: "via.placeholder.com"
            },
            {
                hostname: "i.scdn.co"
            },
            {
                hostname: "upload.wikimedia.org"
            }
        ]
    }
};

export default nextConfig;
