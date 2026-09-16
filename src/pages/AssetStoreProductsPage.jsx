import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiBox,
  FiBookOpen,
  FiCheckCircle,
  FiExternalLink,
  FiLifeBuoy,
} from "react-icons/fi";
import { Link } from "react-router-dom";

import PageSeo from "../components/PageSeo";
import {
  assetStoreProducts,
  publisherProfile,
} from "../data/assetStoreProducts";

function AssetStoreProductsPage() {
  return (
    <>
      <PageSeo
        title="Unity Asset Store Tools"
        description="Unity Asset Store tools by Muhammad Asim, with product documentation and dedicated customer support."
        path="#/asset-store"
      />

      <section className="pb-20 pt-32 sm:pt-36">
        <div className="container-shell">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-400/25 bg-brand-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-300">
              <FiBox />
              Unity Asset Store
            </div>

            <h1 className="text-balance font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Practical Unity tools for production workflows.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              This catalog is the home for my Unity Asset Store tools. Each product includes clear compatibility information, documentation, and a dedicated support path.
            </p>
          </div>

          <div className="mt-12 grid gap-7">
            {assetStoreProducts.map((product, index) => (
              <motion.article
                key={product.slug}
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                className="glass-panel overflow-hidden rounded-3xl"
              >
                <div className="grid min-w-0 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
                  <div className="relative flex min-h-72 min-w-0 items-center justify-center overflow-hidden border-b border-white/10 bg-gradient-to-br from-ink-900 via-[#071a35] to-ink-950 p-4 sm:p-6 lg:min-h-full lg:border-b-0 lg:border-r">
                    <img
                      src={product.coverImage}
                      alt={`${product.title} preview`}
                      className="max-h-[460px] w-full rounded-2xl object-contain object-center shadow-2xl shadow-black/20"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/25 via-transparent to-transparent" />
                  </div>

                  <div className="min-w-0 p-7 sm:p-9">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em]">
                      <span className="rounded-full border border-brand-400/25 bg-brand-400/10 px-3 py-1 text-brand-300">
                        {product.category}
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-slate-400">
                        v{product.version}
                      </span>
                      <span className="rounded-full border border-amber-400/20 bg-amber-400/[0.08] px-3 py-1 text-amber-200">
                        {product.status}
                      </span>
                    </div>

                    <h2 className="mt-5 font-display text-3xl font-semibold text-white">
                      {product.title}
                    </h2>

                    <p className="mt-4 text-base leading-7 text-slate-300">
                      {product.summary}
                    </p>

                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      {product.features.slice(0, 4).map((feature) => (
                        <div key={feature} className="flex gap-3 text-sm leading-6 text-slate-400">
                          <FiCheckCircle className="mt-1 shrink-0 text-brand-300" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 flex flex-wrap gap-3">
                      <Link
                        to={`/asset-store/${product.slug}`}
                        className="focus-ring inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-400 to-accent-500 px-5 py-3 font-semibold text-ink-950"
                      >
                        Product details <FiArrowRight />
                      </Link>

                      <a
                        href={product.documentationUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="focus-ring inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 font-semibold text-white transition hover:border-brand-400/35"
                      >
                        <FiBookOpen /> User guide
                      </a>

                      {product.assetStoreUrl && (
                        <a
                          href={product.assetStoreUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="focus-ring inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 font-semibold text-white transition hover:border-brand-400/35"
                        >
                          <FiExternalLink /> Asset Store
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="glass-panel mt-10 flex flex-col gap-5 rounded-3xl p-7 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <div className="flex items-center gap-2 text-brand-300">
                <FiLifeBuoy />
                <span className="text-sm font-semibold uppercase tracking-[0.15em]">Customer support</span>
              </div>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
                Need help with a product? Use the dedicated support page or email {publisherProfile.supportEmail}.
              </p>
            </div>

            <Link
              to="/support"
              className="focus-ring inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-brand-400/30 bg-brand-400/10 px-5 py-3 font-semibold text-brand-300"
            >
              Open support <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default AssetStoreProductsPage;
