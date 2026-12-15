import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/seo/JsonLd";

import InsightsDetailPage from "@/feature/company/insights-and-news/details/page";
import { getAllMdxContent } from "@/lib/mdx";
import { buildBlogPostJsonLd } from "@/lib/schema";

interface InsightsDetailRouteProps {
	params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({
	params,
}: InsightsDetailRouteProps): Promise<Metadata> {
	const { locale, slug } = await params;
	const blogs = getAllMdxContent("company/insights-and-news/blogs", locale);
	const blog = blogs.find((b) => b.frontmatter.id === slug);

	if (!blog) {
		return {
			title: "Insight Not Found",
		};
	}

	return {
		title:
			blog.frontmatter.metaTitle ||
			`${blog.frontmatter.title} | Delta Equipment Insights`,
		description: blog.frontmatter.metaDescription || blog.frontmatter.excerpt,
		keywords: blog.frontmatter.metaKeywords,
	};
}

export default async function InsightsDetailRoute({
	params,
}: InsightsDetailRouteProps) {
	const { locale, slug } = await params;

	const blogs = getAllMdxContent("company/insights-and-news/blogs", locale);
	const blog = blogs.find((b) => b.frontmatter.id === slug);

	if (!blog) {
		notFound();
	}

	const blogData = { ...blog.frontmatter, content: blog.content };

	return (
		<>
			<JsonLd data={buildBlogPostJsonLd(locale, blogData)} />
			<InsightsDetailPage blog={blogData} locale={locale} />
		</>
	);
}
