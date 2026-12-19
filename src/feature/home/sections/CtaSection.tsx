"use client";

import Image from "next/image";

export function CtaSection({ content }: { content?: any }) {
	const data = content;
	return (
		<section className="relative z-10 w-full overflow-hidden bg-white">
			<div className="relative h-[260px] w-full sm:h-[340px] lg:h-[500px]">
				<Image
					alt={
						data?.alt ||
						"JCB tracked excavator on a low-loader trailer pulled by a white truck"
					}
					className="object-cover object-center"
					fill
					priority
					quality={100}
					src={
						data?.image ||
						"/images/jcb-excavator-delivery-low-loader-truck.webp"
					}
					title={
						data?.title ||
						"Delta Equipment delivers JCB machinery to job sites across Sudan."
					}
				/>
			</div>
		</section>
	);
}
