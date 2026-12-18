import Image from "next/image";
import "./CardLogo.css";
import { serviceLogos } from "./cardTheme";

const formats = { flipkart: "png", myntra: "jpg", meesho: "png", blinkit: "png" };

export default function CardLogo({ service, brand = serviceLogos[service], size = 32 }) {
  const src = brand
    ? `/images/technologies/${brand}.${formats[brand] || "svg"}`
    : "/images/unnity-logo.png";
  return (
    <Image className="card-brand-logo" src={src} width={size} height={size}
      alt="" aria-hidden="true" unoptimized={Boolean(brand)} />
  );
}
