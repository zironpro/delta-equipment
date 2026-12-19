"use client";

import { useState } from "react";

import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { ChevronDown, Clock, Mail, MapPin, PhoneCall } from "lucide-react";

import { cn, getLocalizedHref } from "@/lib/utils";

import { DeltaLogo } from "./DeltaLogo";

export function Footer({ data }: { data?: any }) {
	const [equipmentOpen, setEquipmentOpen] = useState(false);
	const [servicesOpen, setServicesOpen] = useState(false);
	const [hqOpen, setHqOpen] = useState(false);

	const pathname = usePathname();
	const isArabic = pathname?.startsWith("/ar");
	const currentLocale = isArabic ? "ar" : "en";

	return (
		<footer className="border-zinc-900 border-t bg-black font-sans text-slate-300">
			{/* Main Footer Container */}
			<div className="container pt-16 pb-12 lg:pt-20">
				<div className="grid grid-cols-1 gap-y-6 lg:grid-cols-12 lg:gap-16">
					{/* Brand Column (4 cols) */}
					<div className="mb-6 lg:col-span-4 lg:mb-0">
						<div className="flex items-center gap-4">
							<Link
								className="inline-block"
								href={getLocalizedHref(currentLocale, "/")}
							>
								<DeltaLogo className="h-9 w-auto brightness-0 invert" />
							</Link>
							<div className="h-7 w-[1px] bg-zinc-800" />
							<Image
								alt="JCB logo"
								className="h-8 w-auto rounded-sm object-contain"
								height={36}
								priority
								src="/global/jcb-logo.svg"
								title="Delta Equipment is the authorized JCB dealer in Sudan."
								unoptimized
								width={92}
							/>
						</div>

						<p className="mt-5 max-w-sm font-sans text-slate-400 text-sm leading-relaxed">
							{data?.companyDescription ||
								"Sudan's official authorized dealer for JCB heavy industrial machinery, high-payload excavators, Loadall telehandlers, and power generation solutions."}
						</p>

						{/* Social Media Links (Rounded LG SVG Icons) */}
						<div className="mt-6 flex items-center gap-3">
							{/* Instagram */}
							<a
								aria-label="Instagram"
								className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/80 text-slate-400 transition-all duration-300 hover:border-[#FFB800] hover:bg-[#FFB800] hover:text-slate-950"
								href="https://www.instagram.com/delta.equipment?utm_source=ig_web_button_share_sheet&stkn=ZDNlZDc0MzIxNw=="
								rel="noreferrer"
								target="_blank"
							>
								<svg
									className="h-5 w-5"
									fill="none"
									stroke="currentColor"
									strokeWidth="2"
									viewBox="0 0 24 24"
								>
									<rect height="20" rx="5" ry="5" width="20" x="2" y="2" />
									<path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
									<line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
								</svg>
							</a>

							{/* Facebook */}
							<a
								aria-label="Facebook"
								className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/80 text-slate-400 transition-all duration-300 hover:border-[#FFB800] hover:bg-[#FFB800] hover:text-slate-950"
								href="https://www.facebook.com/share/18ht1jaSqq/?mibextid=wwXIfr"
								rel="noreferrer"
								target="_blank"
							>
								<svg
									className="h-5 w-5"
									fill="currentColor"
									viewBox="0 0 24 24"
								>
									<path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
								</svg>
							</a>

							{/* LinkedIn */}
							<a
								aria-label="LinkedIn"
								className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/80 text-slate-400 transition-all duration-300 hover:border-[#FFB800] hover:bg-[#FFB800] hover:text-slate-950"
								href="https://www.linkedin.com/company/deltaequip/home/"
								rel="noreferrer"
								target="_blank"
							>
								<svg
									className="h-5 w-5"
									fill="currentColor"
									viewBox="0 0 24 24"
								>
									<path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
								</svg>
							</a>
						</div>
					</div>

					{/* Links Column 1: Machinery Spectrum (3 cols) */}
					<div className="border-zinc-900 border-t pt-4 lg:col-span-3 lg:border-none lg:pt-0">
						<button
							className="flex w-full cursor-pointer items-center justify-between font-bold font-heading text-lg text-white uppercase tracking-wider focus:outline-none lg:cursor-auto"
							onClick={() => setEquipmentOpen(!equipmentOpen)}
							type="button"
						>
							<span>{data?.equipmentTitle || "Equipment Spectrum"}</span>
							<ChevronDown
								className={cn(
									"h-4 w-4 transition-transform duration-200 lg:hidden",
									equipmentOpen && "rotate-180"
								)}
							/>
						</button>
						<ul
							className={cn(
								"mt-4 space-y-2.5 font-sans text-sm lg:block",
								!equipmentOpen && "hidden"
							)}
						>
							{(
								data?.equipmentLinks || [
									{
										label: "Tracked Excavators",
										href: "/fleet?category=excavators",
									},
									{
										label: "Telescopic Handlers",
										href: "/fleet?category=telehandlers",
									},
									{
										label: "Wheel Loaders",
										href: "/fleet?category=wheel-loaders",
									},
									{
										label: "Backhoe Loaders",
										href: "/fleet?category=backhoes",
									},
									{
										label: "Compaction Rollers",
										href: "/fleet?category=compaction",
									},
									{ label: "Site Dumpers", href: "/fleet?category=dumpers" },
									{ label: "Power Generators", href: "/fleet?category=power" },
								]
							).map((item: any) => (
								<li key={item.label}>
									<Link
										className="inline-flex items-center text-slate-400 transition-colors hover:text-[#FFB800]"
										href={getLocalizedHref(currentLocale, item.href as Route)}
									>
										<span>{item.label}</span>
									</Link>
								</li>
							))}
						</ul>
					</div>

					{/* Links Column 2: Service & Legal (2 cols) */}
					<div className="border-zinc-900 border-t pt-4 lg:col-span-2 lg:border-none lg:pt-0">
						<button
							className="flex w-full cursor-pointer items-center justify-between font-bold font-heading text-lg text-white uppercase tracking-wider focus:outline-none lg:cursor-auto"
							onClick={() => setServicesOpen(!servicesOpen)}
							type="button"
						>
							<span>{data?.servicesTitle || "Services"}</span>
							<ChevronDown
								className={cn(
									"h-4 w-4 transition-transform duration-200 lg:hidden",
									servicesOpen && "rotate-180"
								)}
							/>
						</button>
						<ul
							className={cn(
								"mt-4 space-y-2.5 font-sans text-sm lg:block",
								!servicesOpen && "hidden"
							)}
						>
							{(
								data?.servicesLinks || [
									{
										label: "24/7 Field Support",
										href: "/services/product-support",
									},
									{
										label: "Factory Warranty",
										href: "/services/product-support",
									},
									{
										label: "OEM Spare Parts",
										href: "/services/product-support",
									},
									{
										label: "Annual Service Contract",
										href: "/services/annual-service-contract",
									},
									{
										label: "Preventive Maintenance",
										href: "/services/annual-service-contract",
									},
								]
							).map((item: any) => (
								<li key={item.label}>
									<Link
										className="inline-flex items-center text-slate-400 transition-colors hover:text-[#FFB800]"
										href={getLocalizedHref(currentLocale, item.href as Route)}
									>
										<span>{item.label}</span>
									</Link>
								</li>
							))}
						</ul>
					</div>

					{/* Links Column 3: Contact & Sudan HQ (3 cols) */}
					<div className="border-zinc-900 border-t pt-4 lg:col-span-3 lg:border-none lg:pt-0">
						<button
							className="flex w-full cursor-pointer items-center justify-between font-bold font-heading text-lg text-white uppercase tracking-wider focus:outline-none lg:cursor-auto"
							onClick={() => setHqOpen(!hqOpen)}
							type="button"
						>
							<span>{data?.hqTitle || "Sudan Headquarters"}</span>
							<ChevronDown
								className={cn(
									"h-4 w-4 transition-transform duration-200 lg:hidden",
									hqOpen && "rotate-180"
								)}
							/>
						</button>
						<ul
							className={cn(
								"mt-4 space-y-3.5 font-sans text-slate-400 text-sm lg:block",
								!hqOpen && "hidden"
							)}
						>
							<li className="flex items-start gap-3">
								<MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#FFB800]" />
								<span>
									{data?.hqAddress ||
										"Airport Street, Block 4, Plot No. 388, Atbari City, River Nile State, Sudan"}
								</span>
							</li>
							<li className="flex items-center gap-3">
								<PhoneCall className="h-4 w-4 shrink-0 text-[#FFB800]" />
								<a
									className="font-mono transition-colors hover:text-[#FFB800]"
									href={`tel:${data?.hqPhone?.replace(/\s/g, "") || "1024"}`}
								>
									{data?.hqPhone || "1024"}
								</a>
							</li>
							<li className="flex items-center gap-3">
								<Mail className="h-4 w-4 shrink-0 text-[#FFB800]" />
								<a
									className="transition-colors hover:text-[#FFB800]"
									href={`mailto:${data?.hqEmail || "info@deltaequip.net"}`}
								>
									{data?.hqEmail || "info@deltaequip.net"}
								</a>
							</li>
							<li className="flex items-center gap-3">
								<Clock className="h-4 w-4 shrink-0 text-[#FFB800]" />
								<span>{data?.hqHours || "Mon – Sat: 8:00 AM – 5:00 PM"}</span>
							</li>
						</ul>
					</div>
				</div>

				{/* Bottom Sub-footer */}
				<div className="mt-14 flex flex-col items-center justify-between gap-4 border-zinc-900 border-t pt-8 font-sans text-slate-500 text-xs sm:flex-row">
					<p>
						{data?.copyright ||
							"© 2026 DELTA EQUIPMENT. Official JCB Dealer in Sudan. All rights reserved."}
					</p>

					<p className="text-slate-400">
						{data?.developerCredit || "Designed & Developed by"}{" "}
						<a
							className="font-medium text-white transition-colors hover:text-[#FFB800] hover:underline"
							href="https://zironpro.com"
							rel="noreferrer"
							target="_blank"
						>
							Ziron Pro
						</a>
					</p>
				</div>
			</div>
		</footer>
	);
}
