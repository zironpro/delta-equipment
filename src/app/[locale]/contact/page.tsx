import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/JsonLd";

import { JsonLd } from "@/components/seo/JsonLd";
import ContactPage from "@/feature/contact/page";
import { getMdxContent } from "@/lib/mdx";
import { buildContactJsonLd } from "@/lib/schema";
import { getPageMetadata } from "@/lib/seo";

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	return getPageMetadata("contact", locale);
}

export default async function ContactRoute({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	const heroData = getMdxContent(
		"contact",
		locale,
		"ContactHeroSection"
	)?.frontmatter;
	const formData = getMdxContent(
		"contact",
		locale,
		"ContactFormSection"
	)?.frontmatter;
	const mapData = getMdxContent(
		"contact",
		locale,
		"ContactMapSection"
	)?.frontmatter;

	return (
		<>
			<JsonLd data={buildContactJsonLd(locale)} />
			<ContactPage mdxData={{ heroData, formData, mapData }} />
		</>
	);
}
