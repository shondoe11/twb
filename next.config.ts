import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  //~ api route reads combined.geojson frm disk at runtime - w/o this the file is nt traced into serverless bundle on vercel & api silently returns empty collection
  outputFileTracingIncludes: {
    '/api/locations': ['./data/combined.geojson'],
    '/api/remarks': ['./data/combined.geojson'],
    //~ pin pages fr unknown / stale ids render on demand & look id up in same file
    '/pin/[id]': ['./data/combined.geojson'],
  },
  //~ baseline security headers - csp intentionally omitted fr now since maplibre needs blob: workers & careful tile-host allowlisting
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(self)' },
        ],
      },
    ];
  },
};

export default nextConfig;
