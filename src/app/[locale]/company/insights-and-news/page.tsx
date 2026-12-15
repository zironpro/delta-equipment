import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/JsonLd";

import InsightsAndNewsPage from "@/feature/company/insights-and-news/page";
import { getAllMdxContent, getMdxContent } from "@/lib/mdx";
import { buildInsightsListJsonLd } from "@/lib/schema";
import { getPageMetadata } from "@/lib/seo";

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	return getPageMetadata("insightsAndNews", locale);
}

export default async function InsightsAndNewsRoute({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	const heroMdx = getMdxContent(
		"company/insights-and-news",
		locale,
		"HeroSection"
	);
	const blogs = getAllMdxContent("company/insights-and-news/blogs", locale).map(
		(file) => file.frontmatter
	);

	return (
		<>
			<JsonLd data={buildInsightsListJsonLd(locale, blogs)} />
			<InsightsAndNewsPage mdxData={{ heroMdx, blogs }} />
		</>
	);
}
