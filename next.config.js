/** @type {import('next').NextConfig} */
const nextConfig = {
	experimental: {
		serverComponentsExternalPackages: ["cassandra-driver"]
	}
};

module.exports = nextConfig;
