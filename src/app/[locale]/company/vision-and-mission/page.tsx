import type { Metadata } from "next";

import VisionMissionPage from "@/feature/company/vision-and-mission/page";
import { getMdxContent } from "@/lib/mdx";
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

	return <VisionMissionPage mdxData={{ heroMdx, contentMdx }} />;
}
