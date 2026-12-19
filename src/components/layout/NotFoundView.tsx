"use client";

import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { ArrowLeft, ArrowRight } from "lucide-react";

const COPY = {
	en: {
		title: "Page Not Found",
		description: "The page you're looking for doesn't exist or has been moved.",
		cta: "Go to Homepage",
		imageAlt: "JCB tracked excavator illustration on 404 page",
	},
	ar: {
		title: "الصفحة غير موجودة",
		description: "الصفحة التي تبحث عنها غير موجودة أو تم نقلها.",
		cta: "العودة إلى الرئيسية",
		imageAlt: "حفار JCB مجنزر في صفحة 404",
	},
} as const;

export function NotFoundView() {
	const pathname = usePathname();
	const isArabic = pathname?.startsWith("/ar") ?? false;
	const locale = isArabic ? "ar" : "en";
	const t = COPY[locale];

	return (
		<main
			className="flex min-h-[calc(100vh-5rem)] flex-col items-center justify-center bg-white px-6 pt-32 pb-20 text-center"
			dir={isArabic ? "rtl" : "ltr"}
		>
			<div className="mx-auto flex w-full max-w-2xl flex-col items-center">
				{/* 404 + Slash + JCB Excavator Composition */}
				<div
					aria-hidden="true"
					className="relative mb-6 flex w-full max-w-xl select-none flex-col items-center justify-center pt-2 pb-4 sm:mb-8"
					dir="ltr"
				>
					<div className="relative flex items-center justify-center">
						{/* JCB Yellow Slanted Slash */}
						<span className="-skew-x-[24deg] mr-3 inline-block h-24 w-7 bg-[#FCAF20] sm:mr-5 sm:h-36 sm:w-11 md:h-44 md:w-14" />

						{/* Bold 404 Numerals */}
						<span className="font-extrabold font-manrope text-[#0c0e12] text-[6.75rem] leading-[0.88] tracking-[-0.04em] sm:text-[10.5rem] md:text-[12.5rem]">
							404
						</span>
					</div>

					{/* Overlapping JCB Excavator Cutout */}
					<div className="-mt-12 sm:-mt-20 md:-mt-24 relative z-10 w-60 sm:ml-24 sm:w-80 md:ml-28 md:w-[22rem]">
						<Image
							alt={t.imageAlt}
							className="h-auto w-full object-contain drop-shadow-[0_14px_18px_rgba(12,14,18,0.16)]"
							height={540}
							priority
							src="/images/catagory/jcb-backhoe-loader.webp"
							width={800}
						/>
						{/* Ground Shadow / Yellow Accent Line */}
						<div className="-mt-1.5 mx-auto h-[3px] w-11/12 rounded-full bg-gradient-to-r from-transparent via-[#FCAF20] to-transparent opacity-90" />
					</div>
				</div>

				{/* Copy */}
				<h1 className="font-bold font-manrope text-3xl text-slate-950 tracking-tight sm:text-4xl md:text-[2.75rem]">
					{t.title}
				</h1>
				<p className="mt-3 max-w-md text-base text-slate-600 leading-relaxed sm:text-lg">
					{t.description}
				</p>

				{/* Primary CTA */}
				<Link
					className="btn-curve btn-curve-jcb mt-8 inline-flex items-center gap-2.5 rounded-xl bg-[#FCAF20] px-7 py-3.5 font-heading font-semibold text-slate-950 text-sm tracking-wide shadow-soft-lg transition-all hover:bg-[#e59d18] active:scale-[0.98] sm:text-base"
					href={`/${locale}` as Route}
				>
					<span>{t.cta}</span>
					{isArabic ? (
						<ArrowLeft className="h-4 w-4" />
					) : (
						<ArrowRight className="h-4 w-4" />
					)}
				</Link>
			</div>
		</main>
	);
}
