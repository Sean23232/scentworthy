import { db } from "@/db";
import { ensureSeeded } from "@/db/seed";
import { fragrances, products, experiences, reviews } from "@/db/schema";
import { and, asc, eq } from "drizzle-orm";

export type Fragrance = typeof fragrances.$inferSelect;
export type Product = typeof products.$inferSelect;
export type Experience = typeof experiences.$inferSelect;
export type Review = typeof reviews.$inferSelect;

export async function getFragrances(): Promise<Fragrance[]> {
  await ensureSeeded();
  return db
    .select()
    .from(fragrances)
    .where(eq(fragrances.active, true))
    .orderBy(asc(fragrances.sortOrder));
}

export async function getFragrance(slug: string): Promise<Fragrance | undefined> {
  await ensureSeeded();
  const rows = await db.select().from(fragrances).where(eq(fragrances.slug, slug)).limit(1);
  return rows[0];
}

export async function getProducts(category?: string): Promise<Product[]> {
  await ensureSeeded();
  const base = db.select().from(products);
  const rows = category
    ? await base.where(eq(products.category, category)).orderBy(asc(products.sortOrder))
    : await base.orderBy(asc(products.sortOrder));
  return rows;
}

export async function getMensProducts(): Promise<Product[]> {
  await ensureSeeded();
  return db
    .select()
    .from(products)
    .where(eq(products.collection, "men"))
    .orderBy(asc(products.sortOrder));
}

export async function getFeaturedProducts(): Promise<Product[]> {
  await ensureSeeded();
  return db
    .select()
    .from(products)
    .where(and(eq(products.featured, true)))
    .orderBy(asc(products.sortOrder));
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  await ensureSeeded();
  const rows = await db.select().from(products).where(eq(products.slug, slug)).limit(1);
  return rows[0];
}

export async function getExperiences(): Promise<Experience[]> {
  await ensureSeeded();
  return db.select().from(experiences).orderBy(asc(experiences.id));
}

export async function getExperience(slug: string): Promise<Experience | undefined> {
  await ensureSeeded();
  const rows = await db.select().from(experiences).where(eq(experiences.slug, slug)).limit(1);
  return rows[0];
}

export async function getReviews(): Promise<Review[]> {
  await ensureSeeded();
  return db.select().from(reviews).orderBy(asc(reviews.id));
}

export const CATEGORIES = [
  { slug: "fragrance", label: "Perfume & Fragrance", short: "Fragrance", image: "/images/cat-fragrance.jpg", blurb: "Eau de parfum, oils & mists" },
  { slug: "body", label: "Body", short: "Body", image: "/images/cat-body.jpg", blurb: "Butters, scrubs & oils" },
  { slug: "bath", label: "Bath", short: "Bath", image: "/images/cat-bath.jpg", blurb: "Soaks, soaps & truffles" },
  { slug: "home", label: "Home", short: "Home", image: "/images/cat-home.jpg", blurb: "Candles, diffusers & sprays" },
  { slug: "gift", label: "Gift Cards & Sets", short: "Gifts", image: "/images/cat-home.jpg", blurb: "Give a signature scent" },
];
