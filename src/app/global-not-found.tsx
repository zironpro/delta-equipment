import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";

import { NotFoundView } from "@/components/layout/NotFoundView";

import "./globals.css";

const inter = Inter({
	weight: ["400", "500", "600", "700"],
	subsets: ["latin"],
	variable: "--font-inter",
	display: "swap",
});

const manrope = Manrope({
	weight: ["400", "600", "700", "800"],
	subsets: ["latin"],
	variable: "--font-manrope",
	display: "swap",
});

export const metadata: Metadata = {
	title: "404 - Page Not Found | Delta Equipment",
	description: "The page you're looking for doesn't exist or has been moved.",
};

export default function GlobalNotFound() {
	return (
		<html
			className={`${inter.variable} ${manrope.variable} h-full antialiased`}
			lang="en"
		>
			<body className="flex min-h-full flex-col bg-white font-sans text-slate-900 selection:bg-[#FFB800] selection:text-slate-950">
				<NotFoundView />
			</body>
		</html>
	);
}
