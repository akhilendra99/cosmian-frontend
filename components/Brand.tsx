import Image from "next/image";

export function Brand({ linked = true }: { linked?: boolean }) {
  const logo = <Image src="/assets/cosmian/cosmian-wordmark-logo.png" alt="COSMIAN Technologies" width={2172} height={724} sizes="(max-width: 767px) 237px, 300px" />;
  return linked
    ? <a className="brand" href="#home" aria-label="COSMIAN Technologies home">{logo}</a>
    : <span className="brand">{logo}</span>;
}
