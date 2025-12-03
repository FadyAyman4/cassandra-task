import "./globals.css";

export const metadata = {
	title: "Cassandra CRUD App",
	description: "Next.js Cassandra CRUD Interface"
};

export default function RootLayout({ children }) {
	return (
		<html lang="en">
			<body>{children}</body>
		</html>
	);
}
