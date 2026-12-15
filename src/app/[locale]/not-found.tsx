import type { Metadata } from "next";

import { NotFoundView } from "@/components/layout/NotFoundView";

export const metadata: Metadata = {
	title: "404 - Page Not Found | Delta Equipment",
	description: "The page you're looking for doesn't exist or has been moved.",
};

export default function NotFound() {
	return <NotFoundView />;
}
