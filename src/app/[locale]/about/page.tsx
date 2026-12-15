import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/JsonLd";

import AboutUsPage from "@/feature/company/about-us/page";
import { getMdxContent } from "@/lib/mdx";
import { buildAboutJsonLd } from "@/lib/schema";
import { getPageMetadata } from "@/lib/seo";

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	return getPageMetadata("about", locale);
}

export default async function AboutRoute({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	const heroData = getMdxContent(
		"about",
		locale,
		"AboutHeroSection"
	)?.frontmatter;
	const whoWeAreData = getMdxContent(
		"about",
		locale,
		"WhoWeAreInteractiveSection"
	)?.frontmatter;
	const miningData = getMdxContent(
		"about",
		locale,
		"MiningIndustrialSection"
	)?.frontmatter;
	const presenceData = getMdxContent(
		"about",
		locale,
		"NationwidePresenceSection"
	)?.frontmatter;
	const growthData = getMdxContent(
		"about",
		locale,
		"IndustrialGrowthSection"
	)?.frontmatter;

	return (
		<>
			<JsonLd data={buildAboutJsonLd(locale)} />
			<AboutUsPage
				mdxData={{
					heroData,
					whoWeAreData,
					miningData,
					presenceData,
					growthData,
				}}
			/>
		</>
	);
}
