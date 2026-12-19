"use client";

import { useEffect, useRef, useState } from "react";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { ChevronDownSvg } from "@/assets/svg/ChevronIcon";

import { cn } from "@/lib/utils";

export function LanguageSwitcher() {
	const pathname = usePathname();
	const isArabic = pathname?.startsWith("/ar");
	const [isOpen, setIsOpen] = useState(false);
	const dropdownRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		function handleClickOutside(event: MouseEvent) {
			if (
				dropdownRef.current &&
				!dropdownRef.current.contains(event.target as Node)
			) {
				setIsOpen(false);
			}
		}
		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, []);

	const currentFlag = isArabic
		? "https://flagcdn.com/w40/ae.png"
		: "https://flagcdn.com/w40/us.png";
	const currentLang = isArabic ? "العربية" : "English";

	// Generate safe toggle paths
	const enPath = pathname ? pathname.replace(/^\/(en|ar)/, "/en") : "/en";
	const arPath = pathname ? pathname.replace(/^\/(en|ar)/, "/ar") : "/ar";

	return (
		<div className="relative py-4" ref={dropdownRef}>
			<button
				className={cn(
					"flex cursor-pointer items-center gap-1.5 font-sans font-semibold text-slate-950 text-sm transition-colors hover:text-white focus:outline-none",
					isOpen && "text-white"
				)}
				onClick={() => setIsOpen(!isOpen)}
				type="button"
			>
				<img
					alt=""
					aria-hidden="true"
					className="h-3.5 w-5 rounded-sm object-cover shadow-xs"
					src={currentFlag}
				/>
				<span>{currentLang}</span>
				<ChevronDownSvg
					className={cn(
						"h-2.5 w-2.5 transition-transform duration-200",
						isOpen && "rotate-180"
					)}
				/>
			</button>

			{isOpen && (
				<div className="fade-in zoom-in-95 absolute top-full right-0 z-50 w-36 origin-top-right animate-in duration-200">
					<div className="overflow-hidden rounded-lg border border-slate-800 bg-slate-950 p-1.5 shadow-2xl ring-1 ring-black/20">
						<Link
							className={cn(
								"flex items-center gap-3 rounded-md px-3 py-2 font-semibold text-sm transition-all",
								!isArabic
									? "bg-[#FCAF20]/15 text-[#FCAF20]"
									: "text-slate-100 hover:bg-slate-900 hover:text-[#FCAF20]"
							)}
							href={enPath as any}
							onClick={() => setIsOpen(false)}
						>
							<img
								alt=""
								aria-hidden="true"
								className="h-3.5 w-5 rounded-sm object-cover"
								src="https://flagcdn.com/w40/us.png"
							/>
							English
						</Link>
						<Link
							className={cn(
								"mt-1 flex items-center gap-3 rounded-md px-3 py-2 font-semibold text-sm transition-all",
								isArabic
									? "bg-[#FCAF20]/15 text-[#FCAF20]"
									: "text-slate-100 hover:bg-slate-900 hover:text-[#FCAF20]"
							)}
							href={arPath as any}
							onClick={() => setIsOpen(false)}
						>
							<img
								alt=""
								aria-hidden="true"
								className="h-3.5 w-5 rounded-sm object-cover"
								src="https://flagcdn.com/w40/ae.png"
							/>
							العربية
						</Link>
					</div>
				</div>
			)}
		</div>
	);
}
