interface JsonLdProps {
	data: Record<string, unknown>;
}

/**
 * Renders a sanitized Schema.org JSON-LD script tag per Next.js guidelines.
 */
export function JsonLd({ data }: JsonLdProps) {
	return (
		<script
			dangerouslySetInnerHTML={{
				__html: JSON.stringify(data).replace(/</g, "\\u003c"),
			}}
			type="application/ld+json"
		/>
	);
}
