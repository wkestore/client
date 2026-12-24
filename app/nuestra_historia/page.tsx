import Footer from "components/layout/footer";
import OurStory from "components/story/our-story";
import { getPage, isShopifyConfigured } from "lib/shopify";
import type { Page } from "lib/shopify/types";
import type { Metadata } from "next";
import { cache } from "react";

// Keep content authored in Shopify, including either existing handle spelling.
const getStory = cache(async (): Promise<Page | null> => {
  if (!isShopifyConfigured) return null;
  return (
    (await getPage("nuestra_historia")) ||
    (await getPage("nuestra-historia")) ||
    null
  );
});

export async function generateMetadata(): Promise<Metadata> {
  const story = await getStory();
  const title = story?.seo?.title || story?.title || "Nuestra historia";
  const description =
    story?.seo?.description ||
    story?.bodySummary ||
    "Conoce W’ke: un proyecto familiar conectado con la identidad Cofán, los saberes y el cuidado del territorio.";
  return {
    title,
    description,
    alternates: { canonical: "/nuestra_historia" },
    openGraph: { title, description, type: "article" },
  };
}

export default async function OurStoryPage() {
  const story = await getStory();
  return (
    <>
      <OurStory title={story?.title} body={story?.body} />
      <Footer />
    </>
  );
}
