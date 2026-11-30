/**
 * Machine-readable half of SEO-RULES.md. scripts/verify-content.ts enforces it,
 * so a daily run cannot quietly break what is already earning clicks.
 *
 * WINNERS are the pages Bing shows earning clicks (`npm run bing`, data/bing/). Their titles are
 * frozen here: a run may extend their content and build their cluster, but it
 * must not retitle them. Update this list only from fresh `npm run bing` data
 * (a page joins after 2+ weeks with clicks; it leaves only if Bing shows 0
 * clicks for 4+ weeks), and record the change in SEO-RULES.md's log.
 */
export const WINNERS: Record<string, { title: string; why: string }> = {
  "/best-batana-oil": {
    title: "Best Batana Oil for Hair Growth (2026): 6 Brands Reviewed",
    why: "Bing, 90 days to 2026-11-30: 77 clicks, 2,396 impressions, position 5.4 (60 / 1,933 on 11-27). Queries: best batana oil (for hair growth), batana oil hair growth reviews.",
  },
  "/best-pumpkin-seed-oil-for-hair-loss": {
    title: "Best Pumpkin Seed Oil for Hair (2026): 6 Softgels & Oils Ranked",
    why: "Bing: 27 clicks, 485 impressions, position 4.7, CTR 5.6%. Low-competition single-ingredient topic with one real trial.",
  },
  "/best-hair-growth-products": {
    title: "Best Hair Growth Products (2026): 10 Reviewed & Ranked on Evidence",
    why: "Bing: 13 clicks, 600 impressions, position 5.9 for review-intent 'hair growth products' queries.",
  },
  "/reviews/aveda-invati-scalp-revitalizer": {
    title: "Aveda Invati Review: A Premium Ayurvedic Scalp Serum, Rated 3.6/5",
    why: "Bing: 27 clicks, 408 impressions, position 4.2, CTR 6.6% ('aveda invati reviews'). The brand-review format works.",
  },
  "/find-a-treatment/minoxidil-rogaine": {
    title: "Rogaine vs Minoxidil: Same Drug, Generic ~$8/Month vs $25-$50",
    why: "Bing: 5 clicks, 334 impressions, position 5.7 for 'rogaine vs minoxidil' difference and cost queries.",
  },
  "/best-hair-growth-oil": {
    title: "Best Oils for Hair Growth (2026): 6 Brands Reviewed",
    why: "Bing GetPageStats to 2026-11-30: clicks in 4 weekly buckets (4 clicks, 280 impressions, position 6.4). Joined 2026-11-30.",
  },
  "/best-hair-brush-for-thinning-hair": {
    title: "Best Hair Brush for Thinning Hair (2026): 7 Picks Reviewed",
    why: "Bing: clicks in 3 weekly buckets (4 clicks, 30 impressions, CTR 13.3%). Joined 2026-11-30.",
  },
  "/reviews/nizoral-d-anti-dandruff-shampoo": {
    title: "Nizoral A-D Review: Ketoconazole Shampoo for Hair Loss, 4.3/5",
    why: "Bing: clicks in 2 weekly buckets (3 clicks, 73 impressions, position 5.6). Joined 2026-11-30.",
  },
  "/how-long-does-minoxidil-take-to-work": {
    title: "How Long Does Minoxidil Take to Work? A Month-by-Month Timeline",
    why: "Bing: clicks in 2 weekly buckets (2 clicks, 70 impressions). Joined 2026-11-30.",
  },
  "/best-shampoo-for-dry-damaged-hair": {
    title: "Best Shampoo for Dry Damaged Hair (2026): 6 Brands Reviewed",
    why: "Bing: clicks in 2 weekly buckets (3 clicks, 15 impressions). Joined 2026-11-30.",
  },
  "/best-scalp-massager": {
    title: "Best Scalp Massager for Hair Growth (2026): 7 Brands Reviewed",
    why: "Bing: clicks in 2 weekly buckets (3 clicks, 372 impressions, CTR 0.8%). Joined 2026-11-30.",
  },
  "/best-hair-products-for-men": {
    title: "Best Hair Products for Men (2026): 6 Brands Reviewed",
    why: "Bing: clicks in 2 weekly buckets (2 clicks, 112 impressions; 'men's hair care products'). Joined 2026-11-30.",
  },
  "/best-hair-fibers-for-thinning-hair": {
    title: "Best Hair Fibers for Thinning Hair (2026): 7 Picks Reviewed",
    why: "Bing: clicks in 2 weekly buckets (2 clicks, 28 impressions). Joined 2026-11-30.",
  },
};

/** Clusters the winners belong to. New pages go here first (see SEO-RULES.md). */
export const DOUBLE_DOWN_CLUSTERS = ["batana oil", "pumpkin seed oil", "rosemary oil", "castor oil", "hair growth oils", "brand reviews"];

/** Max title length Bing shows without truncating, in characters. */
export const MAX_TITLE = 65;
