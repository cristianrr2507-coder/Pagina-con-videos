/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        // Fix: remotePatterns reemplaza el deprecado `domains`
        remotePatterns: [
            { protocol: 'https', hostname: 'cdn-icons-png.flaticon.com' },
            { protocol: 'https', hostname: 'flaticon.com' },
            { protocol: 'https', hostname: 'sttem-sas.s3.amazonaws.com' },
            { protocol: 'https', hostname: 'lh3.googleusercontent.com' },
        ],
    },
}

module.exports = nextConfig
