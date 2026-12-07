import Image from "next/image";
import logo from "@/assets/brand/ikigai-logo.png";
import logoWhite from "@/assets/brand/ikigai-logo-white.png";

/** The IKIGAI Training Academy logo. `tone="white"` for photos and dark bands. */
export function Logo({
  tone = "colour",
  className = "",
  preload = false,
  sizes = "80px",
}: {
  tone?: "colour" | "white";
  className?: string;
  preload?: boolean;
  sizes?: string;
}) {
  return (
    <Image
      src={tone === "white" ? logoWhite : logo}
      alt="IKIGAI Training Academy"
      className={`h-auto ${className}`}
      sizes={sizes}
      preload={preload}
    />
  );
}
