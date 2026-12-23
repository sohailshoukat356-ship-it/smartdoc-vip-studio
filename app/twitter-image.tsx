import OpenGraphImage from "./opengraph-image";

export const dynamic = "force-static";
export const alt = "SmartDoc VIP — Free PDF Tools Online";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function TwitterImage() {
  return OpenGraphImage();
}
