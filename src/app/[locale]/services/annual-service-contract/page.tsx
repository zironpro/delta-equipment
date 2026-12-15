import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/JsonLd";

import AnnualServiceContractPage from "@/feature/services/annual-service-contract/page";
import { getMdxContent } from "@/lib/mdx";
import { buildAnnualServiceContractJsonLd } from "@/lib/schema";
import { getPageMetadata } from "@/lib/seo";

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	return getPageMetadata("annualServiceContract", locale);
}

export default async function AnnualServiceContractRoute({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	const heroData = getMdxContent(
		"services/annual-service-contract",
		locale,
		"AnnualServiceHeroSection"
	)?.frontmatter;
	const contentData = getMdxContent(
		"services/annual-service-contract",
		locale,
		"AnnualServiceContentSection"
	)?.frontmatter;

	return (
		<>
			<JsonLd data={buildAnnualServiceContractJsonLd(locale)} />
			<AnnualServiceContractPage mdxData={{ heroData, contentData }} />
		</>
	);
}
