import type { Metadata } from "next";

import ProductSupportPage from "@/feature/services/product-support/page";
import { getMdxContent } from "@/lib/mdx";
import { getPageMetadata } from "@/lib/seo";

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	return getPageMetadata("productSupport", locale);
}

export default async function ProductSupportRoute({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	const heroData = getMdxContent(
		"services/product-support",
		locale,
		"ProductSupportHeroSection"
	)?.frontmatter;
	const contentData = getMdxContent(
		"services/product-support",
		locale,
		"ProductSupportContentSection"
	)?.frontmatter;

	return <ProductSupportPage mdxData={{ heroData, contentData }} />;
}
