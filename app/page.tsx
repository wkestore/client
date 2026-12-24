import {
  Droplet,
  Leaf,
  MountainSnow,
  ShoppingBasket,
  Sprout,
  UserRoundGroup,
} from "lucide-react";
import Footer from "components/layout/footer";
import { ArtSection } from "components/grid/art-section";
import { CategoryCards } from "components/grid/category-cards";
import { ContactSection } from "components/grid/contact-section";
import {
  TerritoryStory,
  territoryStoryCards,
} from "components/grid/territory-story";
import {
  HomeFeaturedHero,
  type FeaturedProductVariant,
} from "components/product/home-featured-hero";
import { getCollectionProducts, getCollections } from "lib/shopify";
import craftsImage from "../assets/images/inicio-categoria-artesanias.png";
import plantsImage from "../assets/images/inicio-categoria-plantas.png";
import keneneImage from "../assets/images/inicio-categoria-kenene.png";
import territoryImage from "../assets/images/inicio-territorio.webp";
import homeArtBotanicalImage from "../assets/images/inicio-arte-botanica.webp";
import homeArtPreparationImage from "../assets/images/inicio-arte-preparacion.webp";
import homeArtSeedsImage from "../assets/images/inicio-arte-semillas.webp";
import homeArtWeaveImage from "../assets/images/inicio-arte-tejido.webp";
import heroImage from "../assets/images/hero.webp";

export const metadata = {
  description:
    "Conoce los productos W’ke, sus presentaciones y la historia de la familia y el territorio.",
  openGraph: {
    type: "website",
  },
};

const values = [
  {
    label: "Naturaleza\ndel territorio",
    Icon: Leaf,
  },
  {
    label: "Saberes\nancestrales",
    Icon: MountainSnow,
  },
  {
    label: "Proyecto\nfamiliar",
    Icon: UserRoundGroup,
  },
];

const categoryDefinitions = [
  {
    title: "Artesanías",
    description:
      "Piezas únicas que reflejan la cultura, la creatividad y el trabajo de la familia.",
    terms: ["artesania"],
    image: craftsImage,
    imageAlt: "Canasto artesanal tejido a mano",
    icon: ShoppingBasket,
  },
  {
    title: "Plantas aromáticas",
    description:
      "Plantas del territorio para el cuidado diario y la vida en armonía.",
    terms: ["plantas", "aromaticas"],
    image: plantsImage,
    imageAlt: "Planta aromática con flor roja en el territorio",
    icon: Sprout,
  },
  {
    title: "Kénene en gotas",
    description: "Una preparación del territorio para tu día a día.",
    terms: ["kenene"],
    image: keneneImage,
    imageAlt: "Frasco de Kénene en gotas junto a semillas del territorio",
    icon: Droplet,
  },
];

function normalizeSearchText(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export default async function HomePage() {
  const [products, collections] = await Promise.all([
    getCollectionProducts({
      collection: "hidden-homepage-featured-items",
    }),
    getCollections(),
  ]);
  const featuredProduct = products.find((product) =>
    `${product.title} ${product.handle}`.toLowerCase().includes("riego"),
  );
  const productVariants: FeaturedProductVariant[] | undefined =
    featuredProduct?.variants.map((variant) => {
      const volume =
        variant.selectedOptions.find(({ name }) =>
          /volumen|presentación|presentacion|tamaño|tamano/i.test(name),
        )?.value ?? variant.title;

      const displayVolume =
        volume.toLowerCase() === "default title"
          ? "Presentación única"
          : volume;

      const amount = new Intl.NumberFormat("es-CO", {
        maximumFractionDigits: 0,
      }).format(Number(variant.price.amount));

      return {
        volume: displayVolume,
        price: `$${amount} ${variant.price.currencyCode}`,
        id: variant.id,
        availableForSale: variant.availableForSale,
      };
    });
  const selectedVolume = productVariants?.find((variant) =>
    variant.volume.includes("120"),
  )?.volume;
  const storyImages = [plantsImage, craftsImage, plantsImage, undefined];
  const storyCards = territoryStoryCards.map((card, index) => ({
    ...card,
    image: storyImages[index],
  }));
  const categoryCards = await Promise.all(
    categoryDefinitions.map(async (category) => {
      const collection = collections.find((item) => {
        const searchable = normalizeSearchText(`${item.title} ${item.handle}`);
        return category.terms.some((term) =>
          searchable.includes(normalizeSearchText(term)),
        );
      });
      return {
        href:
          collection?.path ?? `/search?q=${encodeURIComponent(category.title)}`,
        image: category.image,
        imageAlt: category.imageAlt,
        title: category.title,
        description: category.description,
        icon: category.icon,
      };
    }),
  );

  return (
    <>
      <HomeFeaturedHero
        href={
          featuredProduct
            ? `/product/${featuredProduct.handle}`
            : "/product/preview-riego"
        }
        image={heroImage}
        title={featuredProduct?.title ?? undefined}
        variants={productVariants?.length ? productVariants : undefined}
        selectedVolume={selectedVolume}
        product={featuredProduct}
        values={values}
      />
      <CategoryCards items={categoryCards} visualStyle="editorial" />
      <TerritoryStory
        cards={storyCards}
        image={territoryImage}
        imageAlt="Arroyo entre piedras y vegetación tropical, con luz suave filtrándose entre las hojas"
        visualStyle="editorial"
      />
      <ArtSection
        mainImage={homeArtWeaveImage}
        gallery={[
          {
            src: homeArtBotanicalImage,
            alt: "Composición botánica de plantas del territorio",
          },
          {
            src: homeArtWeaveImage,
            alt: "Detalle de fibras y tejido artesanal",
          },
          {
            src: homeArtSeedsImage,
            alt: "Semillas, frutos y hojas del territorio",
          },
          {
            src: homeArtPreparationImage,
            alt: "Detalle de una preparación botánica W’ke",
          },
        ]}
        landscapeImage={heroImage}
        visualStyle="editorial"
      />
      <ContactSection
        landscapeImage={heroImage}
        detailImage={plantsImage}
        visualStyle="editorial"
      />
      <Footer visualStyle="editorial" />
    </>
  );
}
