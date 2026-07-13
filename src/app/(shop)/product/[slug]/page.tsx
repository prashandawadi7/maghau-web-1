import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductPurchaseActions } from "@/components/product/ProductPurchaseActions";
import { RecordProductView } from "@/components/product/RecordProductView";
import { ReviewsSection } from "@/components/product/ReviewsSection";
import  ProductRail  from "@/components/product/ProductRail";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { RatingStars } from "@/components/ui/RatingStars";
import { getProductBySlug, getSimilarProducts, products } from "@/data/products";
import { breadcrumbSchema, productSchema } from "@/lib/seo";
import { getDiscountPercent } from "@/types/product";
import { ClipboardList, FlaskConical } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: {
      title: product.name,
      description: product.description,
      type: "website",
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) notFound();

  const discount = getDiscountPercent(product);
  const similar = getSimilarProducts(product);

  return (
    <main>
      <JsonLd data={productSchema(product)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Dashboard", href: "/dashboard" },
          { name: product.name, href: `/product/${product.slug}` },
        ])}
      />
      <RecordProductView slug={product.slug} />

      <Container className="py-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <ProductGallery accent={product.imageAccent} productName={product.name} />

          <div className="flex flex-col gap-5">
            <div>
              <p className="text-sm font-medium text-brand-600">{product.brand}</p>
              <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                {product.name}
              </h1>
              <p className="mt-1 text-sm text-ink-muted">{product.unit}</p>
              <RatingStars
                rating={product.rating}
                reviewCount={product.reviewCount}
                size={16}
                className="mt-3"
              />
            </div>

            <div className="flex items-baseline gap-3 border-y border-border py-5">
              <span className="text-3xl font-semibold text-ink">Rs {product.price}</span>
              {product.originalPrice && (
                <>
                  <span className="text-lg text-ink-muted line-through">
                    Rs {product.originalPrice}
                  </span>
                  {discount && (
                    <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700">
                      Save {discount}%
                    </span>
                  )}
                </>
              )}
            </div>

            <ProductPurchaseActions product={product} />

            <div>
              <h2 className="text-sm font-semibold text-ink">Description</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                {product.description}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-border p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                  <ClipboardList size={15} className="text-brand-600" />
                  Ingredients
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                  {product.ingredients ?? "Ingredient details will be added for this product shortly."}
                </p>
              </div>

              <div className="rounded-xl border border-border p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                  <FlaskConical size={15} className="text-brand-600" />
                  Nutritional Information
                </div>
                {product.nutrition ? (
                  <ul className="mt-1.5 flex flex-col gap-1">
                    {product.nutrition.map((fact) => (
                      <li
                        key={fact.label}
                        className="flex justify-between text-xs text-ink-muted"
                      >
                        <span>{fact.label}</span>
                        <span className="font-medium text-ink">{fact.value}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                    Nutritional information will be added for this product shortly.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </Container>

      {similar.length > 0 && <ProductRail title="Similar Products" products={similar} />}

      <Container className="pb-16">
        <ReviewsSection product={product} />
      </Container>
    </main>
  );
}
