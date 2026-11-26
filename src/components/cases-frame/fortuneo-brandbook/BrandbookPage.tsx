import Image from "next/image";

type Props = {
  page: number;
  alt: string;
};

// The page content is exported from Figma with outlined text, so it keeps the brand typeface
// (Söhne) without loading it. Background, header and footer live in BrandbookFrame and never move.
export default function BrandbookPage({ page, alt }: Props) {
  return (
    <Image
      id={`case-fortuneo-brandbook-page-${page}`}
      src={`/works/Fortuneo/release/carrousel/page-${page}.svg`}
      alt={alt}
      width={877}
      height={493}
      draggable={false}
      className="size-full"
    />
  );
}
