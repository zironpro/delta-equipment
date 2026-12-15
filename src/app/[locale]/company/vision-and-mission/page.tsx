import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/JsonLd";

import VisionMissionPage from "@/feature/company/vision-and-mission/page";
import { getMdxContent } from "@/lib/mdx";
import { buildCompanySubpageJsonLd } from "@/lib/schema";
import { getPageMetadata } from "@/lib/seo";

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	return getPageMetadata("visionAndMission", locale);
}

export default async function VisionMissionRoute({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	const heroMdx = getMdxContent(
		"company/vision-and-mission",
		locale,
		"HeroSection"
	);
	const contentMdx = getMdxContent(
		"company/vision-and-mission",
		locale,
		"ContentSection"
	);

	return (
		<>
			<JsonLd data={buildCompanySubpageJsonLd(locale, "visionAndMission")} />
			<VisionMissionPage mdxData={{ heroMdx, contentMdx }} />
		</>
	);
}
