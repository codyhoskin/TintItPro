import StructuredData from "@/components/StructuredData";
import { createPageMetadata, createServiceStructuredData } from "@/lib/seo";

const description = "Protect marble, onyx and natural stone countertops from etching and staining with professionally installed TuffSkin® in Calgary. Request a consultation.";
const path = "/tuffskin";
const image = "/images/tuffskin/IMG_2177.JPG";

export const metadata = {
  ...createPageMetadata({
    title: "Marble Countertop Protection Calgary | TuffSkin®",
    description, path,
    image: { path: image, width: 4032, height: 3024, alt: "Veined kitchen island and matching backsplash" },
  }),
  keywords: null,
};

export default function TuffSkinLayout({ children }: { children: React.ReactNode }) {
  return <>
    <StructuredData data={createServiceStructuredData({
      name: "TuffSkin® Marble & Natural Stone Countertop Protection in Calgary",
      serviceType: "Natural stone countertop protection film installation",
      description, path, image,
    })} />
    {children}
  </>;
}
