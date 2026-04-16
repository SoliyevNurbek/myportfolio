import Image, { type ImageProps } from "next/image";

import { isSafeAssetPath } from "@/lib/security";

type SafeImageProps = Omit<ImageProps, "src"> & {
  src: string;
  fallbackSrc?: string;
};

export function SafeImage({
  src,
  alt,
  fallbackSrc = "/portrait.png",
  ...props
}: SafeImageProps) {
  const safeSrc = isSafeAssetPath(src) ? src : fallbackSrc;

  return <Image src={safeSrc} alt={alt} {...props} />;
}
