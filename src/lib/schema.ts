import { type EquipmentItem, FLEET_CATEGORIES } from "@/data/fleetData";
import { getFleetPageMetadata, getPageMetadata, SITE_URL } from "@/lib/seo";

type JsonObject = Record<string, unknown>;

interface BreadcrumbItem {
	name: string;
	url: string;
}

interface FaqEntry {
	question: string;
	answer: string;
}

interface BlogSummary {
	id: string;
	title?: string;
	excerpt?: string;
	date?: string;
	image?: string;
	category?: string;
	metaTitle?: string;
	metaDescription?: string;
	content?: string;
}

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const LOGO_ID = `${SITE_URL}/#logo`;

const LABELS = {
	en: {
		orgName: "Delta Equipment",
		orgDescription:
			"Delta Equipment is the authorized JCB dealer in Sudan, supplying JCB construction, earthmoving and industrial equipment, diesel generators, genuine spare parts and field service.",
		home: "Home",
		fleet: "Fleet",
		about: "About",
		company: "Company",
		messageFromMd: "Message from the Managing Director",
		visionAndMission: "Vision & Mission",
		insightsAndNews: "Insights & News",
		servicesAndSupport: "Services & Support",
		productSupport: "Product Support",
		annualServiceContract: "Annual Service Contract",
		contact: "Contact",
		allFleetListName: "JCB machines available from Delta Equipment",
		blogName: "Delta Equipment Insights & News",
		countryName: "Sudan",
		locality: "Atbara",
		region: "River Nile State",
		street: "Airport Street, Block 4, Plot No. 388",
		brochureSuffix: "brochure",
		categories: {
			excavators: "Excavators",
			telehandlers: "Telehandlers",
			"wheel-loaders": "Wheel Loaders",
			backhoes: "Backhoe Loaders",
			compaction: "Compaction Rollers",
			"skid-steer": "Skid Steer Loaders",
			power: "Power Generators",
		} as Record<string, string>,
	},
	ar: {
		orgName: "دلتا للمعدات",
		orgDescription:
			"دلتا للمعدات هي الوكيل المعتمد لشركة JCB في السودان، لتوريد معدات الإنشاءات وتحريك التربة والآليات الصناعية ومولدات الديزل وقطع الغيار الأصلية والخدمة الميدانية.",
		home: "الرئيسية",
		fleet: "الأسطول",
		about: "من نحن",
		company: "الشركة",
		messageFromMd: "كلمة المدير العام",
		visionAndMission: "الرؤية والرسالة",
		insightsAndNews: "رؤى وأخبار",
		servicesAndSupport: "الخدمات والدعم",
		productSupport: "دعم المنتجات",
		annualServiceContract: "عقد الصيانة السنوي",
		contact: "اتصل بنا",
		allFleetListName: "آليات JCB المتوفرة لدى دلتا للمعدات",
		blogName: "رؤى وأخبار دلتا للمعدات",
		countryName: "السودان",
		locality: "عطبرة",
		region: "ولاية نهر النيل",
		street: "شارع المطار، مربع 4، قطعة رقم 388",
		brochureSuffix: "كتالوج",
		categories: {
			excavators: "الحفارات",
			telehandlers: "الرافعات التلسكوبية",
			"wheel-loaders": "اللوادر ذات العجلات",
			backhoes: "حفارات باكهو لودر",
			compaction: "مدحلات الدك",
			"skid-steer": "اللوادر الانزلاقية",
			power: "مولدات الطاقة",
		} as Record<string, string>,
	},
} as const;

const HOME_FAQS_EN: FaqEntry[] = [
	{
		question:
			"What heavy machinery lines are available through Delta Equipment in Sudan?",
		answer:
			"Delta Equipment supplies JCB excavators, backhoe loaders, wheel loaders, telehandlers, compaction rollers and high-output diesel generators.",
	},
	{
		question:
			"Do you supply 100% genuine OEM JCB spare parts and warranty coverage?",
		answer:
			"Yes. Spare parts are factory-certified OEM JCB components, and new machines come with full manufacturer warranty, local inspection and genuine replacement parts.",
	},
	{
		question:
			"How quickly can mobile technical support deploy to remote mining or construction job sites?",
		answer:
			"24/7 field units are stationed in key mining and industrial hubs, including River Nile, Northern and Red Sea states, and can reach a job site within hours.",
	},
	{
		question:
			"Can Delta Equipment customize machinery specs or offer flexible fleet purchasing packages?",
		answer:
			"Yes. Options include fleet sizing, fleet purchase agreements, rock attachments, high-temperature cooling packages and operator training.",
	},
	{
		question:
			"How can I schedule a machine demonstration or request an official quotation?",
		answer:
			"Request a quote through the online contact form or the sales hotline, or visit the showroom in Khartoum.",
	},
];

const ARTICLE_JCB_130_FAQS_EN: FaqEntry[] = [
	{
		question:
			"What is the maximum depth the JCB 130 tracked excavator can dig for basements?",
		answer: "Between 4.83 m and 6.03 m, depending on the dipper configuration.",
	},
	{
		question:
			"Can the JCB 130 tracked excavator work in tight urban construction sites?",
		answer:
			"Yes. Its tail swing of about 2.2 m and overall width of 2.49 m suit confined urban sites.",
	},
	{
		question:
			"How much fuel does the JCB 130 tracked excavator consume during foundation work?",
		answer: "Roughly 15 to 20 litres of diesel per hour.",
	},
	{
		question:
			"Is the JCB 130 tracked excavator suitable for hard soil and rocky conditions?",
		answer:
			"Yes. Bucket tearout force is up to 9,375 kgf, and a hydraulic breaker can be fitted for rock.",
	},
	{
		question:
			"What maintenance is required for the JCB 130 tracked excavator during intensive foundation work?",
		answer:
			"Change hydraulic filters every 1,000 hours and inspect the undercarriage about every 250 hours.",
	},
];

function getLabels(locale: string) {
	return locale === "ar" ? LABELS.ar : LABELS.en;
}

function getLang(locale: string): "en" | "ar" {
	return locale === "ar" ? "ar" : "en";
}

function toAbsoluteUrl(assetPath: string): string {
	if (/^https?:\/\//i.test(assetPath)) return assetPath;
	const normalized = assetPath.startsWith("/") ? assetPath : `/${assetPath}`;
	return encodeURI(`${SITE_URL}${normalized}`);
}

function toIsoDate(raw?: string): string | undefined {
	if (!raw) return undefined;
	if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return raw;
	const normalized = raw.replace(/\bSept\b/i, "Sep");
	const parsed = new Date(`${normalized} UTC`);
	if (Number.isNaN(parsed.getTime())) return undefined;
	return parsed.toISOString().slice(0, 10);
}

function parseDetailsFaqs(markdown?: string): FaqEntry[] {
	if (!markdown) return [];
	const faqs: FaqEntry[] = [];
	const regex =
		/<details>\s*<summary>\s*(?:\d+\.\s*)?([\s\S]*?)<\/summary>\s*<div[^>]*>([\s\S]*?)<\/div>\s*<\/details>/gi;
	for (const match of markdown.matchAll(regex)) {
		const question = match[1]?.replace(/<[^>]+>/g, "").trim();
		const answer = match[2]
			?.replace(/<[^>]+>/g, "")
			.replace(/\s+/g, " ")
			.trim();
		if (question && answer) {
			faqs.push({ question, answer });
		}
	}
	return faqs;
}

function buildBreadcrumbList(id: string, items: BreadcrumbItem[]): JsonObject {
	return {
		"@type": "BreadcrumbList",
		"@id": id,
		itemListElement: items.map((item, idx) => ({
			"@type": "ListItem",
			position: idx + 1,
			name: item.name,
			item: item.url,
		})),
	};
}

function buildOrganizationNode(locale: string): JsonObject {
	const t = getLabels(locale);
	const lang = getLang(locale);
	return {
		"@type": "LocalBusiness",
		"@id": ORG_ID,
		name: t.orgName,
		description: t.orgDescription,
		url: `${SITE_URL}/${lang}`,
		logo: {
			"@type": "ImageObject",
			"@id": LOGO_ID,
			url: `${SITE_URL}/global/delta-equipment-logo.svg`,
			caption: t.orgName,
		},
		image: `${SITE_URL}/images/jcb-wheel-loader-excavator-sudan.webp`,
		telephone: "1024",
		email: "info@deltaequip.net",
		address: {
			"@type": "PostalAddress",
			streetAddress: t.street,
			addressLocality: t.locality,
			addressRegion: t.region,
			addressCountry: "SD",
		},
		geo: {
			"@type": "GeoCoordinates",
			latitude: 17.7089153,
			longitude: 34.0005673,
		},
		openingHoursSpecification: [
			{
				"@type": "OpeningHoursSpecification",
				dayOfWeek: [
					"Monday",
					"Tuesday",
					"Wednesday",
					"Thursday",
					"Friday",
					"Saturday",
				],
				opens: "08:00",
				closes: "17:00",
			},
		],
		areaServed: {
			"@type": "Country",
			name: t.countryName,
		},
		brand: {
			"@type": "Brand",
			name: "JCB",
		},
		contactPoint: [
			{
				"@type": "ContactPoint",
				contactType: "sales",
				telephone: "1024",
				email: "info@deltaequip.net",
				areaServed: "SD",
				availableLanguage: ["en", "ar"],
			},
		],
		sameAs: [
			"https://www.instagram.com/delta.equipment",
			"https://www.facebook.com/share/18ht1jaSqq/",
			"https://www.linkedin.com/company/deltaequip/",
		],
	};
}

function buildWebSiteNode(locale: string): JsonObject {
	const t = getLabels(locale);
	const lang = getLang(locale);
	return {
		"@type": "WebSite",
		"@id": WEBSITE_ID,
		url: `${SITE_URL}/${lang}`,
		name: t.orgName,
		publisher: { "@id": ORG_ID },
		inLanguage: ["en", "ar"],
	};
}

export function buildHomeJsonLd(
	locale: string,
	mdxFaqs?: Array<{ question?: string; answer?: string }>
): JsonObject {
	const lang = getLang(locale);
	const t = getLabels(locale);
	const meta = getPageMetadata("home", lang);
	const pageUrl = `${SITE_URL}/${lang}`;

	const faqs: FaqEntry[] =
		lang === "en"
			? HOME_FAQS_EN
			: (mdxFaqs ?? [])
					.filter((item): item is { question: string; answer: string } =>
						Boolean(item.question && item.answer)
					)
					.map((item) => ({ question: item.question, answer: item.answer }));

	const graph: JsonObject[] = [
		buildOrganizationNode(lang),
		buildWebSiteNode(lang),
		{
			"@type": "WebPage",
			"@id": `${pageUrl}#webpage`,
			url: pageUrl,
			name: String(meta.title ?? ""),
			description: String(meta.description ?? ""),
			inLanguage: lang,
			isPartOf: { "@id": WEBSITE_ID },
			about: { "@id": ORG_ID },
			breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
			primaryImageOfPage: {
				"@type": "ImageObject",
				url: `${SITE_URL}/images/jcb-wheel-loader-excavator-sudan.webp`,
			},
			mainEntity: { "@id": ORG_ID },
		},
		buildBreadcrumbList(`${pageUrl}#breadcrumb`, [
			{ name: t.home, url: `${SITE_URL}/${lang}` },
		]),
	];

	if (faqs.length > 0) {
		graph.push({
			"@type": "FAQPage",
			"@id": `${pageUrl}#faq`,
			inLanguage: lang,
			mainEntity: faqs.map((faq) => ({
				"@type": "Question",
				name: faq.question,
				acceptedAnswer: {
					"@type": "Answer",
					text: faq.answer,
				},
			})),
		});
	}

	return { "@context": "https://schema.org", "@graph": graph };
}

export function buildFleetJsonLd(
	locale: string,
	fleetItems: EquipmentItem[],
	category?: string | string[]
): JsonObject {
	const lang = getLang(locale);
	const t = getLabels(locale);
	const normalizedCategory =
		typeof category === "string" ? category.trim().toLowerCase() : undefined;
	const activeCategory =
		normalizedCategory &&
		normalizedCategory !== "all" &&
		FLEET_CATEGORIES.some((cat) => cat.id === normalizedCategory)
			? normalizedCategory
			: undefined;

	const meta = getFleetPageMetadata(lang, activeCategory);
	const pageUrl = activeCategory
		? `${SITE_URL}/${lang}/fleet?category=${activeCategory}`
		: `${SITE_URL}/${lang}/fleet`;

	const filteredItems = activeCategory
		? fleetItems.filter((item) => item.category === activeCategory)
		: fleetItems;

	const categoryLabel = activeCategory
		? t.categories[activeCategory] ||
			FLEET_CATEGORIES.find((c) => c.id === activeCategory)?.name ||
			activeCategory
		: undefined;

	const breadcrumbs: BreadcrumbItem[] = [
		{ name: t.home, url: `${SITE_URL}/${lang}` },
		{ name: t.fleet, url: `${SITE_URL}/${lang}/fleet` },
	];
	if (categoryLabel) {
		breadcrumbs.push({ name: categoryLabel, url: pageUrl });
	}

	const itemListName = categoryLabel
		? `JCB ${categoryLabel}`
		: t.allFleetListName;

	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "CollectionPage",
				"@id": `${pageUrl}#webpage`,
				url: pageUrl,
				name: String(meta.title ?? ""),
				description: String(meta.description ?? ""),
				inLanguage: lang,
				isPartOf: { "@id": WEBSITE_ID },
				about: { "@id": ORG_ID },
				breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
				primaryImageOfPage: {
					"@type": "ImageObject",
					url: `${SITE_URL}/images/fleet-img-banner.png`,
				},
				mainEntity: { "@id": `${pageUrl}#itemlist` },
			},
			buildBreadcrumbList(`${pageUrl}#breadcrumb`, breadcrumbs),
			{
				"@type": "ItemList",
				"@id": `${pageUrl}#itemlist`,
				name: itemListName,
				numberOfItems: filteredItems.length,
				itemListElement: filteredItems.map((item, idx) => ({
					"@type": "ListItem",
					position: idx + 1,
					url: `${SITE_URL}/${lang}/fleet/${item.slug}`,
					name: item.name,
				})),
			},
		],
	};
}

export function buildProductJsonLd(
	locale: string,
	item: EquipmentItem
): JsonObject {
	const lang = getLang(locale);
	const t = getLabels(locale);
	const pageUrl = `${SITE_URL}/${lang}/fleet/${item.slug}`;
	const imageUrl = toAbsoluteUrl(item.detailImage || item.image);
	const description = item.tagline || item.description;
	const categoryLabel =
		t.categories[item.category] || item.categoryName || item.category;

	const productNode: JsonObject = {
		"@type": "Product",
		"@id": `${pageUrl}#product`,
		name: item.name,
		description,
		url: pageUrl,
		image: [imageUrl],
		model: item.model,
		sku: item.slug.toUpperCase(),
		category: categoryLabel,
		brand: {
			"@type": "Brand",
			name: "JCB",
		},
		manufacturer: {
			"@type": "Organization",
			name: "JCB",
		},
	};

	const specEntries = Object.entries(item.specifications || {});
	if (specEntries.length > 0) {
		productNode.additionalProperty = specEntries.map(([name, value]) => ({
			"@type": "PropertyValue",
			name,
			value,
		}));
	}

	if (item.brochure) {
		productNode.subjectOf = {
			"@type": "DigitalDocument",
			name: `${item.name} ${t.brochureSuffix}`,
			url: toAbsoluteUrl(item.brochure),
			encodingFormat: "application/pdf",
		};
	}

	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "ItemPage",
				"@id": `${pageUrl}#webpage`,
				url: pageUrl,
				name:
					lang === "ar"
						? `${item.name} | أسطول دلتا للمعدات`
						: `${item.name} | Delta Equipment Fleet`,
				description,
				inLanguage: lang,
				isPartOf: { "@id": WEBSITE_ID },
				about: { "@id": ORG_ID },
				breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
				primaryImageOfPage: {
					"@type": "ImageObject",
					url: imageUrl,
				},
				mainEntity: { "@id": `${pageUrl}#product` },
			},
			buildBreadcrumbList(`${pageUrl}#breadcrumb`, [
				{ name: t.home, url: `${SITE_URL}/${lang}` },
				{ name: t.fleet, url: `${SITE_URL}/${lang}/fleet` },
				{
					name: categoryLabel,
					url: `${SITE_URL}/${lang}/fleet?category=${item.category}`,
				},
				{ name: item.name, url: pageUrl },
			]),
			productNode,
		],
	};
}

export function buildAboutJsonLd(locale: string): JsonObject {
	const lang = getLang(locale);
	const t = getLabels(locale);
	const meta = getPageMetadata("about", lang);
	const pageUrl = `${SITE_URL}/${lang}/about`;

	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "AboutPage",
				"@id": `${pageUrl}#webpage`,
				url: pageUrl,
				name: String(meta.title ?? ""),
				description: String(meta.description ?? ""),
				inLanguage: lang,
				isPartOf: { "@id": WEBSITE_ID },
				about: { "@id": ORG_ID },
				breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
				primaryImageOfPage: {
					"@type": "ImageObject",
					url: `${SITE_URL}/images/about-us/company-overview.webp`,
				},
				mainEntity: { "@id": ORG_ID },
			},
			buildBreadcrumbList(`${pageUrl}#breadcrumb`, [
				{ name: t.home, url: `${SITE_URL}/${lang}` },
				{ name: t.about, url: pageUrl },
			]),
		],
	};
}

export function buildCompanySubpageJsonLd(
	locale: string,
	pageKey: "messageFromMd" | "visionAndMission"
): JsonObject {
	const lang = getLang(locale);
	const t = getLabels(locale);
	const meta = getPageMetadata(pageKey, lang);
	const slug =
		pageKey === "messageFromMd" ? "message-from-md" : "vision-and-mission";
	const pageLabel =
		pageKey === "messageFromMd" ? t.messageFromMd : t.visionAndMission;
	const pageUrl = `${SITE_URL}/${lang}/company/${slug}`;

	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "WebPage",
				"@id": `${pageUrl}#webpage`,
				url: pageUrl,
				name: String(meta.title ?? ""),
				description: String(meta.description ?? ""),
				inLanguage: lang,
				isPartOf: { "@id": WEBSITE_ID },
				about: { "@id": ORG_ID },
				breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
			},
			buildBreadcrumbList(`${pageUrl}#breadcrumb`, [
				{ name: t.home, url: `${SITE_URL}/${lang}` },
				{ name: t.company, url: `${SITE_URL}/${lang}/about` },
				{ name: pageLabel, url: pageUrl },
			]),
		],
	};
}

export function buildInsightsListJsonLd(
	locale: string,
	blogs: BlogSummary[]
): JsonObject {
	const lang = getLang(locale);
	const t = getLabels(locale);
	const meta = getPageMetadata("insightsAndNews", lang);
	const pageUrl = `${SITE_URL}/${lang}/company/insights-and-news`;

	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "CollectionPage",
				"@id": `${pageUrl}#webpage`,
				url: pageUrl,
				name: String(meta.title ?? ""),
				description: String(meta.description ?? ""),
				inLanguage: lang,
				isPartOf: { "@id": WEBSITE_ID },
				about: { "@id": ORG_ID },
				breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
				mainEntity: { "@id": `${pageUrl}#blog` },
			},
			buildBreadcrumbList(`${pageUrl}#breadcrumb`, [
				{ name: t.home, url: `${SITE_URL}/${lang}` },
				{ name: t.company, url: `${SITE_URL}/${lang}/about` },
				{ name: t.insightsAndNews, url: pageUrl },
			]),
			{
				"@type": "Blog",
				"@id": `${pageUrl}#blog`,
				name: t.blogName,
				url: pageUrl,
				inLanguage: lang,
				publisher: { "@id": ORG_ID },
				blogPost: blogs.map((blog) => {
					const postUrl = `${pageUrl}/${blog.id}`;
					const isoDate = toIsoDate(blog.date);
					return {
						"@type": "BlogPosting",
						"@id": `${postUrl}#article`,
						headline: blog.title || blog.id,
						url: postUrl,
						...(isoDate ? { datePublished: isoDate } : {}),
						...(blog.image ? { image: toAbsoluteUrl(blog.image) } : {}),
					};
				}),
			},
		],
	};
}

export function buildBlogPostJsonLd(
	locale: string,
	blog: BlogSummary
): JsonObject {
	const lang = getLang(locale);
	const t = getLabels(locale);
	const pageUrl = `${SITE_URL}/${lang}/company/insights-and-news/${blog.id}`;
	const imageUrl = blog.image ? toAbsoluteUrl(blog.image) : undefined;
	const isoDate = toIsoDate(blog.date);
	const pageName = blog.metaTitle || `${blog.title || blog.id} | ${t.orgName}`;
	const description = blog.metaDescription || blog.excerpt || "";

	const faqs =
		lang === "en" && blog.id === "jcb-130-tracked-excavator"
			? ARTICLE_JCB_130_FAQS_EN
			: parseDetailsFaqs(blog.content);

	const blogPosting: JsonObject = {
		"@type": "BlogPosting",
		"@id": `${pageUrl}#article`,
		headline: blog.title || blog.id,
		description,
		...(imageUrl ? { image: [imageUrl] } : {}),
		...(isoDate ? { datePublished: isoDate, dateModified: isoDate } : {}),
		...(blog.category ? { articleSection: blog.category } : {}),
		inLanguage: lang,
		author: {
			"@type": "Organization",
			"@id": ORG_ID,
			name: t.orgName,
			url: `${SITE_URL}/${lang}`,
		},
		publisher: { "@id": ORG_ID },
		mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
		...(blog.id === "jcb-130-tracked-excavator"
			? { about: { "@id": `${SITE_URL}/${lang}/fleet/jcb-130#product` } }
			: {}),
	};

	const webPage: JsonObject = {
		"@type": "WebPage",
		"@id": `${pageUrl}#webpage`,
		url: pageUrl,
		name: pageName,
		description,
		inLanguage: lang,
		isPartOf: { "@id": WEBSITE_ID },
		about: { "@id": ORG_ID },
		breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
		...(imageUrl
			? {
					primaryImageOfPage: {
						"@type": "ImageObject",
						url: imageUrl,
					},
				}
			: {}),
	};

	const graph: JsonObject[] = [
		webPage,
		buildBreadcrumbList(`${pageUrl}#breadcrumb`, [
			{ name: t.home, url: `${SITE_URL}/${lang}` },
			{
				name: t.insightsAndNews,
				url: `${SITE_URL}/${lang}/company/insights-and-news`,
			},
			{ name: blog.title || blog.id, url: pageUrl },
		]),
		blogPosting,
	];

	if (faqs.length > 0) {
		graph.push({
			"@type": "FAQPage",
			"@id": `${pageUrl}#faq`,
			inLanguage: lang,
			mainEntity: faqs.map((faq) => ({
				"@type": "Question",
				name: faq.question,
				acceptedAnswer: {
					"@type": "Answer",
					text: faq.answer,
				},
			})),
		});
	}

	return { "@context": "https://schema.org", "@graph": graph };
}

export function buildProductSupportJsonLd(locale: string): JsonObject {
	const lang = getLang(locale);
	const t = getLabels(locale);
	const meta = getPageMetadata("productSupport", lang);
	const pageUrl = `${SITE_URL}/${lang}/services/product-support`;

	const isAr = lang === "ar";
	const offers = isAr
		? [
				{
					name: "توريد قطع الغيار الأصلية",
					description: "مكونات JCB أصلية معتمدة مدعومة بضمان المصنع.",
				},
				{
					name: "برامج الصيانة الوقائية",
					description:
						"فحوصات دورية مجدولة للحفاظ على الكفاءة وإطالة عمر المحرك.",
				},
				{
					name: "التشخيص الفني واستكشاف الأعطال",
					description: "نظام LiveLink والتشخيص المحوسب لتحديد الأعطال بسرعة.",
				},
				{
					name: "الدعم الميداني في موقع العمل",
					description:
						"وحدات هندسية متنقلة تغطي مناطق التعدين والإنشاءات في جميع أنحاء السودان.",
				},
			]
		: [
				{
					name: "Genuine Spare Parts Supply",
					description:
						"Authentic JCB OEM components backed by factory warranty.",
				},
				{
					name: "Preventive Maintenance Programs",
					description:
						"Scheduled inspections that preserve efficiency and extend engine life.",
				},
				{
					name: "Technical Diagnostics & Troubleshooting",
					description:
						"LiveLink and computerized diagnostics to locate machine faults quickly.",
				},
				{
					name: "On-Site Field Service Support",
					description:
						"Mobile engineering units covering mining and construction zones across Sudan.",
				},
			];

	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "WebPage",
				"@id": `${pageUrl}#webpage`,
				url: pageUrl,
				name: String(meta.title ?? ""),
				description: String(meta.description ?? ""),
				inLanguage: lang,
				isPartOf: { "@id": WEBSITE_ID },
				about: { "@id": ORG_ID },
				breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
				mainEntity: { "@id": `${pageUrl}#service` },
			},
			buildBreadcrumbList(`${pageUrl}#breadcrumb`, [
				{ name: t.home, url: `${SITE_URL}/${lang}` },
				{ name: t.servicesAndSupport, url: pageUrl },
				{ name: t.productSupport, url: pageUrl },
			]),
			{
				"@type": "Service",
				"@id": `${pageUrl}#service`,
				name: isAr ? "دعم منتجات JCB" : "JCB Product Support",
				serviceType: isAr
					? "قطع غيار وصيانة وخدمة ميدانية للمعدات الثقيلة"
					: "Heavy equipment parts, maintenance and field service",
				description: isAr
					? "قطع غيار JCB الأصلية والصيانة الوقائية والتشخيص الفني والخدمة الميدانية في موقع العمل لآليات JCB في السودان."
					: "Genuine JCB spare parts, preventive maintenance, technical diagnostics and on-site field service for JCB machinery in Sudan.",
				url: pageUrl,
				provider: { "@id": ORG_ID },
				brand: { "@type": "Brand", name: "JCB" },
				areaServed: { "@type": "Country", name: t.countryName },
				hasOfferCatalog: {
					"@type": "OfferCatalog",
					name: isAr ? "خدمات دعم المنتجات" : "Product support services",
					itemListElement: offers.map((offer) => ({
						"@type": "Offer",
						itemOffered: {
							"@type": "Service",
							name: offer.name,
							description: offer.description,
						},
					})),
				},
			},
		],
	};
}

export function buildAnnualServiceContractJsonLd(locale: string): JsonObject {
	const lang = getLang(locale);
	const t = getLabels(locale);
	const meta = getPageMetadata("annualServiceContract", lang);
	const pageUrl = `${SITE_URL}/${lang}/services/annual-service-contract`;
	const isAr = lang === "ar";

	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "WebPage",
				"@id": `${pageUrl}#webpage`,
				url: pageUrl,
				name: String(meta.title ?? ""),
				description: String(meta.description ?? ""),
				inLanguage: lang,
				isPartOf: { "@id": WEBSITE_ID },
				about: { "@id": ORG_ID },
				breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
				mainEntity: { "@id": `${pageUrl}#service` },
			},
			buildBreadcrumbList(`${pageUrl}#breadcrumb`, [
				{ name: t.home, url: `${SITE_URL}/${lang}` },
				{
					name: t.servicesAndSupport,
					url: `${SITE_URL}/${lang}/services/product-support`,
				},
				{ name: t.annualServiceContract, url: pageUrl },
			]),
			{
				"@type": "Service",
				"@id": `${pageUrl}#service`,
				name: isAr
					? "عقد الصيانة السنوي لآليات JCB"
					: "JCB Annual Service Contract",
				serviceType: isAr
					? "عقد صيانة سنوي للمعدات الثقيلة"
					: "Annual maintenance contract for heavy equipment",
				description: isAr
					? "عقد صيانة سنوي لآليات JCB الجديدة والمستعملة يشمل خدمتين رئيسيتين وثلاث خدمات ثانوية مجدولة، مع خصومات على قطع غيار JCB الأصلية والزيوت والأجور، وفحص شامل للآلية وسجل صيانة كامل لدى الوكيل."
					: "Annual service contract for new and used JCB machines covering two major and three minor scheduled services, with discounts on genuine JCB parts, lubricants and labour, a machine health check at each service and a full dealer service history.",
				url: pageUrl,
				provider: { "@id": ORG_ID },
				brand: { "@type": "Brand", name: "JCB" },
				areaServed: { "@type": "Country", name: t.countryName },
			},
		],
	};
}

export function buildContactJsonLd(locale: string): JsonObject {
	const lang = getLang(locale);
	const t = getLabels(locale);
	const meta = getPageMetadata("contact", lang);
	const pageUrl = `${SITE_URL}/${lang}/contact`;

	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "ContactPage",
				"@id": `${pageUrl}#webpage`,
				url: pageUrl,
				name: String(meta.title ?? ""),
				description: String(meta.description ?? ""),
				inLanguage: lang,
				isPartOf: { "@id": WEBSITE_ID },
				about: { "@id": ORG_ID },
				breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
				mainEntity: { "@id": ORG_ID },
			},
			buildBreadcrumbList(`${pageUrl}#breadcrumb`, [
				{ name: t.home, url: `${SITE_URL}/${lang}` },
				{ name: t.contact, url: pageUrl },
			]),
			buildOrganizationNode(lang),
		],
	};
}
