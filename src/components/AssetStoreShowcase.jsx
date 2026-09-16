import { FiArrowRight, FiBox, FiLifeBuoy } from "react-icons/fi";
import { Link } from "react-router-dom";

import { assetStoreProducts } from "../data/assetStoreProducts";
import SectionTitle from "./SectionTitle";

function AssetStoreShowcase() {
  return (
    <section id="asset-store-tools" className="py-24">
      <div className="container-shell">
        <SectionTitle
          eyebrow="Unity Asset Store"
          title="Production-focused Unity tools with clear documentation and support."
          description="A growing catalog of Unity Editor tools. Each product has dedicated compatibility details, documentation, and a support path."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {assetStoreProducts.slice(0, 2).map((product) => (
            <article key={product.slug} className="glass-panel overflow-hidden rounded-3xl">
              <img
                src={product.coverImage}
                alt={`${product.title} preview`}
                className="aspect-[3/2] w-full border-b border-white/10 bg-gradient-to-br from-ink-900 via-[#071a35] to-ink-950 object-contain object-center p-3 sm:p-4"
              />

              <div className="p-6 sm:p-7">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-brand-300">
                  <FiBox /> {product.category}
                </div>
                <h3 className="mt-3 font-display text-2xl font-semibold text-white">{product.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{product.summary}</p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to={`/asset-store/${product.slug}`}
                    className="focus-ring inline-flex items-center gap-2 rounded-xl bg-brand-400 px-4 py-2.5 text-sm font-semibold text-ink-950"
                  >
                    View product <FiArrowRight />
                  </Link>
                  <Link
                    to="/support"
                    className="focus-ring inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white"
                  >
                    <FiLifeBuoy /> Support
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-7 text-center">
          <Link
            to="/asset-store"
            className="focus-ring inline-flex items-center gap-2 rounded-xl border border-brand-400/30 bg-brand-400/10 px-5 py-3 font-semibold text-brand-300"
          >
            Browse all Asset Store tools <FiArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default AssetStoreShowcase;
