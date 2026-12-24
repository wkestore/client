import type { Metadata } from "next";

import Footer from "components/layout/footer";
import ContactPage from "components/contact/contact-page";
import { getPage, isShopifyConfigured } from "lib/shopify";
import { baseUrl } from "lib/utils";

async function getContactPage() {
  if (!isShopifyConfigured) return null;
  return (await getPage("contacto")) || null;
}

export async function generateMetadata(): Promise<Metadata> {
  const page = await getContactPage();

  return {
    title: page?.seo?.title || page?.title || "Contacto",
    description:
      page?.seo?.description ||
      page?.bodySummary ||
      "Escríbenos para resolver tus dudas sobre W’ke, nuestros productos y colaboraciones.",
    alternates: { canonical: `${baseUrl}/contacto` },
  };
}

export default async function ContactRoute() {
  const page = await getContactPage();

  return (
    <>
      <ContactPage title={page?.title} summary={page?.bodySummary} />
      <Footer />
    </>
  );
}
