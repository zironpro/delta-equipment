import type { Metadata } from "next";

import AnnualServiceContractPage from "@/feature/services/annual-service-contract/page";
import { getMdxContent } from "@/lib/mdx";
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

	return <AnnualServiceContractPage mdxData={{ heroData, contentData }} />;
}
