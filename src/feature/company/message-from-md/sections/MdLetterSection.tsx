"use client";

import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";

import { ArrowUpRight, Quote } from "lucide-react";
import ReactMarkdown from "react-markdown";

import { DeltaLogo } from "@/components/layout/DeltaLogo";
import { Button } from "@/components/ui/button";

export function MdLetterSection({ content }: { content?: any }) {
	const data = {
		companyName: content?.companyName || "DELTA EQUIPMENT CO. LTD.",
		companySubtitle:
			content?.companySubtitle || "Sole Authorized Dealer for JCB in Sudan",
		locations:
			content?.locations || "Khartoum • Atbara • Al-Obeidia • Abu Hamad",
		salutation: content?.salutation || "Dear Valued Customers & Partners,",
		paragraph1:
			content?.paragraph1 ||
			"Welcome to **Delta Equipment**, the sole authorized JCB dealer in Sudan. It is my privilege to introduce our company and the comprehensive range of heavy equipment, power solutions, and technical services we provide to support Sudan's growing industrial and infrastructure sectors.",
		paragraph2:
			content?.paragraph2 ||
			"Since beginning our journey in 2018 with JCB diesel generators, we have grown to become the official sole representative for JCB machinery in Sudan. Today, we serve the mining, construction, agriculture, and infrastructure sectors with genuine JCB equipment, spare parts, and responsive technical support backed by over 15 years of industry experience.",
		quote:
			content?.quote ||
			'"Our team is committed to providing reliable solutions that keep your operations running efficiently, even in the most demanding conditions. From the gold mining regions of the Nile River State to infrastructure projects across Khartoum and beyond, Delta Equipment stands with you every step of the way."',
		paragraph3:
			content?.paragraph3 ||
			"We take great pride in supporting Sudan's development and building long-term partnerships with our customers. Thank you for choosing Delta Equipment as your trusted JCB partner.",
		signOff: content?.signOff || "Sincerely,",
		title: content?.title || "Managing Director",
		signOffCompany:
			content?.signOffCompany || "Delta Equipment • Official JCB Dealer Sudan",
		btnExplore: content?.btnExplore || "Explore Machinery Catalog",
		btnAbout: content?.btnAbout || "About Delta",
	};

	return (
		<section className="bg-[#FAF6F0] py-16 font-sans text-slate-900 sm:py-24">
			<div className="container">
				{/* Letterhead Paper Container */}
				<div className="relative overflow-hidden rounded-lg border border-slate-300 bg-white shadow-md">
					{/* Top Gold Accent Bar */}
					<div className="h-2 w-full bg-[#FCAF20]" />

					<div className="p-8 sm:p-14">
						{/* Official Letterhead Header */}
						<div className="flex flex-col gap-6 border-slate-950 border-b-2 pb-8 sm:flex-row sm:items-center sm:justify-between">
							{/* Logos: Delta & JCB */}
							<div className="flex items-center gap-4">
								<DeltaLogo className="h-8 w-auto text-slate-950" />
								<div className="h-8 w-[1px] bg-slate-300" />
								<Image
									alt="JCB logo"
									className="h-8 w-auto object-contain"
									height={40}
									src="/global/jcb-logo.svg"
									title="Delta Equipment is the authorized JCB dealer in Sudan."
									width={110}
								/>
							</div>

							{/* Right Letterhead Details */}
							<div className="space-y-1 text-left font-sans text-slate-700 text-xs leading-tight sm:text-right">
								<p className="font-bold text-slate-950 text-xs">
									{data.companyName}
								</p>
								<p className="text-[11px] text-slate-600">
									{data.companySubtitle}
								</p>
								<p className="font-medium text-[11px] text-slate-500">
									{data.locations}
								</p>
							</div>
						</div>

						{/* Header Salutation */}
						<div className="pt-8">
							<span className="font-extrabold text-lg text-slate-950 sm:text-xl">
								{data.salutation}
							</span>
						</div>

						{/* Message Body */}
						<div className="mt-6 space-y-6 font-medium text-lg text-slate-800 leading-relaxed">
							<div className="prose prose-slate max-w-none font-medium prose-strong:font-bold prose-strong:text-slate-950 text-lg text-slate-800">
								<ReactMarkdown>{data.paragraph1}</ReactMarkdown>
							</div>

							<div className="prose prose-slate max-w-none font-medium text-lg text-slate-800">
								<ReactMarkdown>{data.paragraph2}</ReactMarkdown>
							</div>

							{/* Highlight Quote Box */}
							<div className="my-8 rounded-lg border border-amber-200 bg-amber-50/60 p-6 sm:p-8">
								<div className="flex gap-4">
									<Quote className="h-8 w-8 shrink-0 text-[#EAA800]" />
									<p className="font-medium text-base text-slate-950 italic leading-relaxed sm:text-lg">
										{data.quote}
									</p>
								</div>
							</div>

							<div className="prose prose-slate max-w-none font-medium text-lg text-slate-800">
								<ReactMarkdown>{data.paragraph3}</ReactMarkdown>
							</div>
						</div>

						{/* Sign-off & Signature Block */}
						<div className="mt-12 flex flex-col gap-6 border-slate-200 border-t pt-8 sm:flex-row sm:items-center sm:justify-between">
							<div>
								<p className="font-semibold text-slate-500 text-xs uppercase tracking-wider">
									{data.signOff}
								</p>
								<h3 className="mt-2 font-extrabold text-lg text-slate-950">
									{data.title}
								</h3>
								<p className="font-bold text-[#EAA800] text-sm">
									{data.signOffCompany}
								</p>
							</div>

							<div className="flex items-center gap-3">
								<Link href={"/fleet" as Route}>
									<Button className="h-10 bg-slate-950 px-5 font-bold font-sans text-white text-xs hover:bg-slate-800">
										<span>{data.btnExplore}</span>
										<ArrowUpRight className="ml-1.5 h-3.5 w-3.5" />
									</Button>
								</Link>

								<Link href={"/about" as Route}>
									<Button
										className="h-10 border-slate-300 bg-white px-5 font-sans font-semibold text-slate-900 text-xs hover:bg-slate-50"
										variant="outline"
									>
										<span>{data.btnAbout}</span>
									</Button>
								</Link>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
