import { db } from "@/db";
import { sql } from "drizzle-orm";
import { fragrances, products, experiences, reviews } from "@/db/schema";
import { FRAGRANCE_SEED, PRODUCT_SEED, EXPERIENCE_SEED, REVIEW_SEED } from "@/db/seed-data";

let seedPromise: Promise<void> | null = null;

async function run() {
  const [{ count }] = await db
    .select({ count: sql<number>`cast(count(*) as int)` })
    .from(fragrances);
  if (Number(count) === 0) {
    await db.insert(fragrances).values(FRAGRANCE_SEED).onConflictDoNothing();
  }

  const [p] = await db.select({ count: sql<number>`cast(count(*) as int)` }).from(products);
  if (Number(p.count) === 0) {
    await db.insert(products).values(PRODUCT_SEED).onConflictDoNothing();
  }

  const [e] = await db.select({ count: sql<number>`cast(count(*) as int)` }).from(experiences);
  if (Number(e.count) === 0) {
    await db.insert(experiences).values(EXPERIENCE_SEED).onConflictDoNothing();
  }

  const [r] = await db.select({ count: sql<number>`cast(count(*) as int)` }).from(reviews);
  if (Number(r.count) === 0) {
    await db.insert(reviews).values(REVIEW_SEED).onConflictDoNothing();
  }
}

export function ensureSeeded(): Promise<void> {
  if (!seedPromise) {
    seedPromise = run().catch((err) => {
      seedPromise = null;
      throw err;
    });
  }
  return seedPromise;
}
