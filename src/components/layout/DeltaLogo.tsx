import Image from "next/image";

export function DeltaLogo({
	className = "h-10 w-auto",
}: {
	className?: string;
}) {
	return (
		<Image
			alt="Delta Equipment logo"
			className={className}
			height={204}
			priority
			src="/global/delta-equipment-logo.svg"
			title="Delta Equipment, Atbara, Sudan."
			unoptimized
			width={974}
		/>
	);
}
