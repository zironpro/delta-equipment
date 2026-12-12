import type { MetadataRoute } from "next";

import { FLEET_CATEGORIES } from "@/data/fleetData";
import { getLocalizedFleet } from "@/lib/fleetFetcher";
import { getAllMdxContent } from "@/lib/mdx";
import { SITE_URL } from "@/lib/seo";

import fs from "node:fs";
import path from "node:path";

const LOCALES = ["en", "ar"] as const;

interface StaticRouteConfig {
	path: string;
	changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
	priority: number;
}

const STATIC_ROUTES: StaticRouteConfig[] = [
	{ path: "", changeFrequency: "weekly", priority: 1.0 },
	{ path: "/fleet", changeFrequency: "weekly", priority: 0.9 },
	{ path: "/about", changeFrequency: "monthly", priority: 0.8 },
	{
		path: "/company/message-from-md",
		changeFrequency: "monthly",
		priority: 0.7,
	},
	{
		path: "/company/vision-and-mission",
		changeFrequency: "monthly",
		priority: 0.7,
	},
	{
		path: "/company/insights-and-news",
		changeFrequency: "weekly",
		priority: 0.8,
	},
	{
		path: "/services/product-support",
		changeFrequency: "monthly",
		priority: 0.8,
	},
	{
		path: "/services/annual-service-contract",
		changeFrequency: "monthly",
		priority: 0.8,
	},
	{ path: "/contact", changeFrequency: "monthly", priority: 0.8 },
];

function getFileLastModified(relativePath: string, fallback: Date): Date {
	try {
		const fullPath = path.join(process.cwd(), relativePath);
		return fs.statSync(fullPath).mtime;
	} catch {
		return fallback;
	}
}

function buildLocalizedAlternates(routePath: string) {
	return {
		languages: {
			en: `${SITE_URL}/en${routePath}`,
			ar: `${SITE_URL}/ar${routePath}`,
		},
	};
}

export default function sitemap(): MetadataRoute.Sitemap {
	const now = new Date();
	const entries: MetadataRoute.Sitemap = [];

	// 1. Static localized routes
	for (const route of STATIC_ROUTES) {
		const alternates = buildLocalizedAlternates(route.path);
		for (const locale of LOCALES) {
			entries.push({
				url: `${SITE_URL}/${locale}${route.path}`,
				lastModified: now,
				changeFrequency: route.changeFrequency,
				priority: route.priority,
				alternates,
			});
		}
	}

	// 2. Fleet category filter routes (?category=...)
	const activeCategories = FLEET_CATEGORIES.filter((cat) => cat.id !== "all");
	for (const category of activeCategories) {
		const routePath = `/fleet?category=${category.id}`;
		const alternates = buildLocalizedAlternates(routePath);
		for (const locale of LOCALES) {
			entries.push({
				url: `${SITE_URL}/${locale}${routePath}`,
				lastModified: now,
				changeFrequency: "weekly",
				priority: 0.8,
				alternates,
			});
		}
	}

	// 3. Dynamic machine detail pages + brochure PDFs
	const brochurePaths = new Set<string>();
	for (const locale of LOCALES) {
		const fleetItems = getLocalizedFleet(locale);
		for (const item of fleetItems) {
			const routePath = `/fleet/${item.slug}`;
			const lastModified = getFileLastModified(
				`src/data/fleet/machines/${locale}/${item.id}.mdx`,
				now
			);
			entries.push({
				url: `${SITE_URL}/${locale}${routePath}`,
				lastModified,
				changeFrequency: "monthly",
				priority: 0.7,
				alternates: buildLocalizedAlternates(routePath),
			});

			if (item.brochure) {
				brochurePaths.add(item.brochure);
			}
		}
	}

	// 4. Dynamic insights & news articles
	for (const locale of LOCALES) {
		const blogs = getAllMdxContent("company/insights-and-news/blogs", locale);
		for (const blog of blogs) {
			const slug = blog.frontmatter.id;
			const routePath = `/company/insights-and-news/${slug}`;
			const lastModified = getFileLastModified(
				`src/data/company/insights-and-news/blogs/${locale}/${slug}.mdx`,
				now
			);
			entries.push({
				url: `${SITE_URL}/${locale}${routePath}`,
				lastModified,
				changeFrequency: "monthly",
				priority: 0.7,
				alternates: buildLocalizedAlternates(routePath),
			});
		}
	}

	// 5. Public brochure PDFs referenced by fleet equipment
	for (const brochurePath of brochurePaths) {
		const normalized = brochurePath.startsWith("/")
			? brochurePath
			: `/${brochurePath}`;
		entries.push({
			url: `${SITE_URL}${normalized}`,
			lastModified: getFileLastModified(`public${normalized}`, now),
			changeFrequency: "yearly",
			priority: 0.5,
		});
	}

	return entries;
}
