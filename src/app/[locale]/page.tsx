import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/JsonLd";

import HomePage from "@/feature/home/page";
import { getAllMdxContent, getMdxContent } from "@/lib/mdx";
import { buildHomeJsonLd } from "@/lib/schema";
import { getPageMetadata } from "@/lib/seo";

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	return getPageMetadata("home", locale);
}

export default async function Home({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	const heroData = getMdxContent("home", locale, "HeroSection")?.frontmatter;
	const categoryData = getMdxContent(
		"home",
		locale,
		"CategorySection"
	)?.frontmatter;
	const overviewData = getMdxContent(
		"home",
		locale,
		"OverviewSection"
	)?.frontmatter;
	const featuresData = getMdxContent(
		"home",
		locale,
		"FeaturesShowcaseSection"
	)?.frontmatter;
	let newsData = getMdxContent("home", locale, "NewsSection")?.frontmatter;
	const faqData = getMdxContent("home", locale, "FaqSection")?.frontmatter;
	const ctaData = getMdxContent("home", locale, "CtaSection")?.frontmatter;

	const blogs = getAllMdxContent("company/insights-and-news/blogs", locale).map(
		(file) => file.frontmatter
	);
	if (newsData) {
		newsData = { ...newsData, articles: blogs };
	}

	return (
		<>
			<JsonLd data={buildHomeJsonLd(locale, faqData?.faqItems)} />
			<HomePage
				mdxData={{
					heroData,
					categoryData,
					overviewData,
					featuresData,
					newsData,
					faqData,
					ctaData,
				}}
			/>
		</>
	);
}
