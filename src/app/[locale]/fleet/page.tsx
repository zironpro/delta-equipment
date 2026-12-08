import type { Metadata } from "next";

import FleetPage from "@/feature/fleet/page";
import { getLocalizedFleet } from "@/lib/fleetFetcher";
import { getMdxContent } from "@/lib/mdx";
import { getFleetPageMetadata } from "@/lib/seo";

export async function generateMetadata({
	params,
	searchParams,
}: {
	params: Promise<{ locale: string }>;
	searchParams: Promise<{ category?: string | string[] }>;
}): Promise<Metadata> {
	const [{ locale }, { category }] = await Promise.all([params, searchParams]);
	return getFleetPageMetadata(locale, category);
}

export default async function Fleet({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	const heroData = getMdxContent(
		"fleet",
		locale,
		"FleetHeroSection"
	)?.frontmatter;
	const gridData = getMdxContent(
		"fleet",
		locale,
		"FleetGridSection"
	)?.frontmatter;
	const highlightsData = getMdxContent(
		"fleet",
		locale,
		"FleetHighlightsSection"
	)?.frontmatter;
	const fleetItems = getLocalizedFleet(locale);

	return (
		<FleetPage
			fleetItems={fleetItems}
			locale={locale}
			mdxData={{ heroData, gridData, highlightsData }}
		/>
	);
}
