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
            }
        ]
    }
};

export default nextConfig;
