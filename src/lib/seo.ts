import type { Metadata } from "next";

export const SITE_URL =
	process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
	"https://deltaequip.net";

interface SeoEntry {
	title: string;
	description: string;
	keywords?: string[];
}

interface LocalizedSeoEntry {
	en: SeoEntry;
	ar: SeoEntry;
}

export type SeoPageKey =
	| "home"
	| "about"
	| "messageFromMd"
	| "visionAndMission"
	| "insightsAndNews"
	| "fleet"
	| "productSupport"
	| "annualServiceContract"
	| "contact";

const PAGE_SEO: Record<SeoPageKey, LocalizedSeoEntry> = {
	home: {
		en: {
			title: "Authorized JCB Dealer in Sudan | Delta Equipment",
			description:
				"Delta Equipment is your trusted authorized JCB dealer in Sudan, offering JCB construction equipment and machinery for construction, earthmoving, and industrial applications.",
			keywords: [
				"JCB dealer Sudan",
				"JCB Sudan",
				"heavy equipment Sudan",
				"construction machinery Sudan",
				"JCB spare parts Sudan",
				"heavy equipment Atbara",
			],
		},
		ar: {
			title: "الوكيل المعتمد لشركة JCB في السودان | دلتا للمعدات",
			description:
				"دلتا للمعدات هي وكيلكم المعتمد والموثوق لشركة JCB في السودان، حيث نوفر معدات وآليات JCB للإنشاءات وأعمال الحفر وتحريك التربة والتطبيقات الصناعية.",
			keywords: [
				"وكيل JCB السودان",
				"JCB السودان",
				"معدات ثقيلة السودان",
				"آليات البناء السودان",
				"قطع غيار JCB السودان",
				"معدات ثقيلة عطبرة",
			],
		},
	},
	messageFromMd: {
		en: {
			title: "Message from the Managing Director | Delta Equipment Sudan",
			description:
				"Read our Managing Director's message on Delta Equipment's commitment to powering Sudan's construction, mining and agriculture sectors with JCB machinery.",
			keywords: [
				"Delta Equipment managing director",
				"heavy equipment company Sudan",
				"JCB Sudan",
			],
		},
		ar: {
			title: "كلمة المدير العام | دلتا للمعدات السودان",
			description:
				"اقرأ رسالة المدير العام حول التزام دلتا للمعدات بدعم قطاعات الإنشاءات والتعدين والزراعة في السودان بآليات JCB.",
			keywords: [
				"المدير العام دلتا للمعدات",
				"شركة معدات ثقيلة السودان",
				"JCB السودان",
			],
		},
	},
	visionAndMission: {
		en: {
			title: "Vision & Mission | JCB Heavy Equipment Partner in Sudan",
			description:
				"Our vision and mission: to be Sudan's most trusted heavy equipment partner, delivering JCB machines, genuine parts and expert support to every project.",
			keywords: [
				"Delta Equipment vision mission",
				"heavy equipment partner Sudan",
				"JCB Sudan",
			],
		},
		ar: {
			title: "الرؤية والرسالة | شريك المعدات الثقيلة JCB في السودان",
			description:
				"رؤيتنا ورسالتنا: أن نكون الشريك الأكثر ثقة للمعدات الثقيلة في السودان، بتقديم آليات JCB وقطع الغيار الأصلية والدعم الفني المتخصص لكل مشروع.",
			keywords: [
				"رؤية ورسالة دلتا للمعدات",
				"شريك معدات ثقيلة السودان",
				"JCB السودان",
			],
		},
	},
	about: {
		en: {
			title: "About Delta Equipment | Sole JCB Dealer in Sudan",
			description:
				"Delta Equipment is Sudan's sole authorised JCB dealer backed by 15+ years of management experience in heavy machinery solutions.",
			keywords: [
				"about Delta Equipment",
				"sole JCB dealer Sudan",
				"heavy machinery company Atbara",
				"JCB distributor Sudan",
			],
		},
		ar: {
			title: "عن دلتا للمعدات | الوكيل الوحيد لـ JCB في السودان",
			description:
				"دلتا للمعدات هي الوكيل الوحيد المعتمد لشركة JCB في السودان، مدعومة بخبرة إدارية تتجاوز 15 عامًا في حلول الآليات الثقيلة.",
			keywords: [
				"عن دلتا للمعدات",
				"الوكيل الوحيد لـ JCB السودان",
				"شركة آليات ثقيلة عطبرة",
				"موزع JCB السودان",
			],
		},
	},
	fleet: {
		en: {
			title: "JCB Machines for Sale in Sudan | Delta Equipment",
			description:
				"Explore JCB machines in Sudan: excavators, backhoe loaders, wheel loaders, telehandlers, compactors, skid steers and generators. Request a quote today.",
			keywords: [
				"JCB machines Sudan",
				"construction equipment for sale Sudan",
				"heavy machinery Sudan",
				"buy JCB Sudan",
				"JCB price Sudan",
			],
		},
		ar: {
			title: "آليات JCB للبيع في السودان | دلتا للمعدات",
			description:
				"استكشف آليات JCB في السودان: الحفارات، حفارات باكهو لودر، اللوادر ذات العجلات، الرافعات التلسكوبية، المدحلات، اللوادر الانزلاقية والمولدات. اطلب عرض سعر اليوم.",
			keywords: [
				"آليات JCB السودان",
				"معدات بناء للبيع السودان",
				"آليات ثقيلة السودان",
				"شراء JCB السودان",
				"أسعار JCB السودان",
			],
		},
	},
	productSupport: {
		en: {
			title: "JCB Service & Genuine Spare Parts in Sudan | Delta",
			description:
				"Keep your JCB running with Delta Equipment's product support in Sudan: genuine spare parts, trained technicians, field service and repairs nationwide.",
			keywords: [
				"JCB spare parts Sudan",
				"JCB service Sudan",
				"heavy equipment repair Sudan",
				"genuine JCB parts",
				"JCB maintenance Atbara",
			],
		},
		ar: {
			title: "خدمة JCB وقطع الغيار الأصلية في السودان | دلتا للمعدات",
			description:
				"حافظ على أداء آليات JCB مع دعم المنتجات من دلتا للمعدات في السودان: قطع غيار أصلية، فنيون مدربون، خدمة ميدانية وإصلاحات في جميع أنحاء البلاد.",
			keywords: [
				"قطع غيار JCB السودان",
				"خدمة JCB السودان",
				"إصلاح معدات ثقيلة السودان",
				"قطع غيار JCB أصلية",
				"صيانة JCB عطبرة",
			],
		},
	},
	annualServiceContract: {
		en: {
			title: "JCB Annual Service Contract in Sudan | Delta Equipment",
			description:
				"Reduce downtime with Delta annual service contract in Sudan: scheduled maintenance, genuine parts and priority technician support for your fleet.",
			keywords: [
				"JCB service contract Sudan",
				"annual maintenance contract Sudan",
				"fleet maintenance Sudan",
				"JCB preventive maintenance",
			],
		},
		ar: {
			title: "عقد الصيانة السنوي لآليات JCB في السودان | دلتا للمعدات",
			description:
				"قلّل فترات التوقف مع عقد الصيانة السنوي من دلتا في السودان: صيانة دورية مجدولة، قطع غيار أصلية وأولوية الدعم الفني لأسطولك.",
			keywords: [
				"عقد صيانة JCB السودان",
				"عقد صيانة سنوي السودان",
				"صيانة الأساطيل السودان",
				"الصيانة الوقائية JCB",
			],
		},
	},
	insightsAndNews: {
		en: {
			title: "Latest News | JCB & Heavy Equipment in Sudan | Delta",
			description:
				"Latest news from Delta Equipment: new JCB machines, projects, events and service updates for contractors, miners and farmers across Sudan.",
			keywords: [
				"JCB news Sudan",
				"Delta Equipment news",
				"heavy equipment Sudan news",
			],
		},
		ar: {
			title: "أحدث الأخبار | JCB والمعدات الثقيلة في السودان | دلتا",
			description:
				"أحدث الأخبار من دلتا للمعدات: آليات JCB الجديدة، المشاريع، الفعاليات وتحديثات الخدمة للمقاولين وشركات التعدين والمزارعين في السودان.",
			keywords: [
				"أخبار JCB السودان",
				"أخبار دلتا للمعدات",
				"أخبار المعدات الثقيلة السودان",
			],
		},
	},
	contact: {
		en: {
			title: "Contact Delta Equipment | JCB Dealer in Atbara, Sudan",
			description:
				"Contact Delta Equipment, Airport Street, Atbara, River Nile State, Sudan. Call 1024 or email info@deltaequip.net for JCB sales and service.",
			keywords: [
				"contact Delta Equipment",
				"JCB dealer Atbara",
				"JCB Sudan phone",
				"heavy equipment River Nile State",
			],
		},
		ar: {
			title: "تواصل مع دلتا للمعدات | وكيل JCB في عطبرة، السودان",
			description:
				"تواصل مع دلتا للمعدات، شارع المطار، عطبرة، ولاية نهر النيل، السودان. اتصل على 1024 أو راسل info@deltaequip.net لمبيعات وخدمات JCB.",
			keywords: [
				"تواصل مع دلتا للمعدات",
				"وكيل JCB عطبرة",
				"رقم JCB السودان",
				"معدات ثقيلة ولاية نهر النيل",
			],
		},
	},
};

const FLEET_CATEGORY_SEO: Record<string, LocalizedSeoEntry> = {
	excavators: {
		en: {
			title: "JCB Excavators for Sale in Sudan | Delta Equipment",
			description:
				"Buy JCB tracked and wheeled excavators in Sudan, including the JCB 345, 225, 215 and 205. Fuel-efficient, powerful and backed by local parts and service.",
			keywords: [
				"JCB excavator Sudan",
				"excavator for sale Sudan",
				"JCB 130 price Sudan",
				"JCB NXT 140",
				"tracked excavator Sudan",
			],
		},
		ar: {
			title: "حفارات JCB للبيع في السودان | دلتا للمعدات",
			description:
				"اشترِ حفارات JCB المجنزرة وذات العجلات في السودان، بما في ذلك JCB 345 و225 و215 و205. كفاءة في استهلاك الوقود وقوة أداء مع قطع غيار وخدمة محلية.",
			keywords: [
				"حفار JCB السودان",
				"حفار للبيع السودان",
				"سعر JCB 130 السودان",
				"JCB NXT 140",
				"حفار مجنزر السودان",
			],
		},
	},
	backhoes: {
		en: {
			title: "JCB Backhoe Loaders for Sale in Sudan | 3DX & 2DX",
			description:
				"Get the world's best-selling backhoe loader in Sudan. JCB 3DX Plus, 3CX and Super Loader for roads, utilities and construction, with local support.",
			keywords: [
				"JCB backhoe loader Sudan",
				"JCB 3DX price Sudan",
				"JCB 3DX Plus",
				"backhoe for sale Sudan",
				"JCB Super Loader",
			],
		},
		ar: {
			title: "حفارات باكهو لودر JCB للبيع في السودان | 3DX و2DX",
			description:
				"احصل على حفار باكهو لودر الأكثر مبيعًا في العالم في السودان. JCB 3DX Plus و3CX وSuper Loader للطرق والمرافق والإنشاءات مع دعم محلي.",
			keywords: [
				"باكهو لودر JCB السودان",
				"سعر JCB 3DX السودان",
				"JCB 3DX Plus",
				"حفار باكهو للبيع السودان",
				"JCB Super Loader",
			],
		},
	},
	"wheel-loaders": {
		en: {
			title: "JCB Wheel Loaders for Sale in Sudan | Delta Equipment",
			description:
				"JCB wheel loaders for quarries, mining, construction and agriculture in Sudan. High productivity, low fuel use and genuine parts support from Delta.",
			keywords: [
				"JCB wheel loader Sudan",
				"wheel loader for sale Sudan",
				"front loader Sudan",
			],
		},
		ar: {
			title: "لوادر JCB ذات العجلات للبيع في السودان | دلتا للمعدات",
			description:
				"لوادر JCB ذات العجلات للمحاجر والتعدين والإنشاءات والزراعة في السودان. إنتاجية عالية واستهلاك منخفض للوقود ودعم بقطع الغيار الأصلية من دلتا.",
			keywords: [
				"لودر JCB السودان",
				"لودر بعجلات للبيع السودان",
				"لودر أمامي السودان",
			],
		},
	},
	telehandlers: {
		en: {
			title: "JCB Telehandlers (Loadall) in Sudan | Delta Equipment",
			description:
				"JCB Loadall telescopic handlers in Sudan for lifting and placing loads on construction sites, farms and warehouses. Request a price from Delta today.",
			keywords: [
				"JCB telehandler Sudan",
				"JCB Loadall Sudan",
				"telescopic handler Sudan",
			],
		},
		ar: {
			title: "رافعات JCB التلسكوبية (Loadall) في السودان | دلتا للمعدات",
			description:
				"رافعات JCB Loadall التلسكوبية في السودان لرفع ومناولة الأحمال في مواقع البناء والمزارع والمستودعات. اطلب عرض سعر من دلتا اليوم.",
			keywords: [
				"رافعة تلسكوبية JCB السودان",
				"JCB Loadall السودان",
				"تلي هاندلر السودان",
			],
		},
	},
	compaction: {
		en: {
			title: "JCB Compactors & Rollers in Sudan | Delta Equipment",
			description:
				"JCB soil and asphalt compactors and rollers for road building and earthworks in Sudan. Reliable compaction backed by Delta Equipment's local service.",
			keywords: [
				"JCB compactor Sudan",
				"road roller Sudan",
				"vibratory roller Sudan",
				"soil compactor",
			],
		},
		ar: {
			title: "مدحلات وهراسات JCB في السودان | دلتا للمعدات",
			description:
				"مدحلات وهراسات JCB للتربة والأسفلت لأعمال الطرق والردم في السودان. دك موثوق مدعوم بالخدمة المحلية من دلتا للمعدات.",
			keywords: [
				"مدحلة JCB السودان",
				"هراس طرق السودان",
				"مدحلة اهتزازية السودان",
				"مدحلة تربة",
			],
		},
	},
	"skid-steer": {
		en: {
			title: "JCB Skid Steer Loaders in Sudan | Delta Equipment",
			description:
				"JCB skid steer and compact track loaders in Sudan with the safe single-arm design. Ideal for construction, cleaning and farm work. Get a quote today.",
			keywords: [
				"JCB skid steer Sudan",
				"skid steer loader for sale Sudan",
				"compact track loader Sudan",
			],
		},
		ar: {
			title: "اللوادر الانزلاقية JCB للبيع في السودان | دلتا للمعدات",
			description:
				"لوادر JCB الانزلاقية والمدمجة المجنزرة في السودان بتصميم الذراع الأحادي الآمن. مثالية للإنشاءات والتنظيف وأعمال المزارع. احصل على عرض سعر اليوم.",
			keywords: [
				"لودر انزلاقي JCB السودان",
				"سكييد ستير للبيع السودان",
				"لودر مدمج مجنزر السودان",
			],
		},
	},
	power: {
		en: {
			title: "JCB Diesel Generators in Sudan | Power Solutions | Delta",
			description:
				"Reliable JCB diesel generators in Sudan for sites, factories, hospitals and homes. Prime and standby power from Delta Equipment with local service.",
			keywords: [
				"diesel generator Sudan",
				"JCB generator Sudan",
				"generator price Sudan",
				"standby generator Khartoum",
				"power generator Atbara",
			],
		},
		ar: {
			title: "مولدات ديزل JCB في السودان | حلول الطاقة | دلتا للمعدات",
			description:
				"مولدات ديزل JCB موثوقة في السودان للمواقع والمصانع والمستشفيات والمنازل. طاقة رئيسية واحتياطية من دلتا للمعدات مع خدمة محلية.",
			keywords: [
				"مولد ديزل السودان",
				"مولد JCB السودان",
				"أسعار المولدات السودان",
				"مولد احتياطي الخرطوم",
				"مولد كهرباء عطبرة",
			],
		},
	},
};

function resolveLocaleEntry(
	localized: LocalizedSeoEntry,
	locale: string
): SeoEntry {
	return locale === "ar" ? localized.ar : localized.en;
}

function toMetadata(entry: SeoEntry): Metadata {
	return {
		title: entry.title,
		description: entry.description,
		...(entry.keywords ? { keywords: entry.keywords } : {}),
		openGraph: {
			title: entry.title,
			description: entry.description,
		},
	};
}

/**
 * Returns localized Next.js Metadata for a static route ("en" or "ar").
 */
export function getPageMetadata(key: SeoPageKey, locale: string): Metadata {
	return toMetadata(resolveLocaleEntry(PAGE_SEO[key], locale));
}

/**
 * Returns localized Next.js Metadata for the fleet page, resolving
 * category-specific SEO tags when a matching `?category=` query param is set.
 */
export function getFleetPageMetadata(
	locale: string,
	category?: string | string[]
): Metadata {
	const normalizedCategory =
		typeof category === "string" ? category.trim().toLowerCase() : undefined;

	if (normalizedCategory && FLEET_CATEGORY_SEO[normalizedCategory]) {
		return toMetadata(
			resolveLocaleEntry(FLEET_CATEGORY_SEO[normalizedCategory], locale)
		);
	}

	return getPageMetadata("fleet", locale);
}
