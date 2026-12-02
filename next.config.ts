import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	serverExternalPackages: ["@electric-sql/pglite"],
	poweredByHeader: false,
	experimental: {
		agentUpgrade: "security",
	},
	async headers() {
		const securityHeaders = [
			{ key: "X-Content-Type-Options", value: "nosniff" },
			{ key: "X-Frame-Options", value: "DENY" },
			{ key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
			{ key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
			{
				key: "Content-Security-Policy",
				value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'",
			},
		];
		if (process.env.NODE_ENV === "production") {
			securityHeaders.push({
				key: "Strict-Transport-Security",
				value: "max-age=31536000",
			});
		}
		return [
			{ source: "/:path*", headers: securityHeaders },
			{
				source: "/orders/:path*",
				headers: [
					{ key: "Cache-Control", value: "private, no-store, max-age=0" },
					{ key: "X-Robots-Tag", value: "noindex, nofollow" },
				],
			},
		];
	},
};

export default nextConfig;
