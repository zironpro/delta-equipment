import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/JsonLd";

import MessageFromMdPage from "@/feature/company/message-from-md/page";
import { getMdxContent } from "@/lib/mdx";
import { buildCompanySubpageJsonLd } from "@/lib/schema";
import { getPageMetadata } from "@/lib/seo";

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	return getPageMetadata("messageFromMd", locale);
}

export default async function MessageFromMdRoute({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	const heroMdx = getMdxContent(
		"company/message-from-md",
		locale,
		"HeroSection"
	);
	const letterMdx = getMdxContent(
		"company/message-from-md",
		locale,
		"LetterSection"
	);

	return (
		<>
			<JsonLd data={buildCompanySubpageJsonLd(locale, "messageFromMd")} />
			<MessageFromMdPage mdxData={{ heroMdx, letterMdx }} />
		</>
	);
}
