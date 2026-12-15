import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/JsonLd";

import FleetPage from "@/feature/fleet/page";
import { getLocalizedFleet } from "@/lib/fleetFetcher";
import { getMdxContent } from "@/lib/mdx";
import { buildFleetJsonLd } from "@/lib/schema";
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
	searchParams,
}: {
	params: Promise<{ locale: string }>;
	searchParams: Promise<{ category?: string | string[] }>;
}) {
	const [{ locale }, { category }] = await Promise.all([params, searchParams]);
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
		<>
			<JsonLd data={buildFleetJsonLd(locale, fleetItems, category)} />
			<FleetPage
				fleetItems={fleetItems}
				locale={locale}
				mdxData={{ heroData, gridData, highlightsData }}
			/>
		</>
	);
}
