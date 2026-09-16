import {
  FiArrowLeft,
  FiBookOpen,
  FiCheckCircle,
  FiExternalLink,
  FiLifeBuoy,
} from "react-icons/fi";
import { Link, useParams } from "react-router-dom";

import PageSeo from "../components/PageSeo";
import { getAssetStoreProduct } from "../data/assetStoreProducts";

function AssetStoreProductPage() {
  const { slug } = useParams();
  const product = getAssetStoreProduct(slug);

  if (!product) {
    return (
      <section className="pb-24 pt-36">
        <div className="container-shell">
          <div className="glass-panel rounded-3xl p-8 text-center">
            <h1 className="font-display text-3xl font-semibold text-white">Product not found</h1>
            <Link to="/asset-store" className="mt-6 inline-flex text-brand-300">
              Back to Asset Store tools
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <PageSeo
        title={product.title}
        description={product.summary}
        path={`#/asset-store/${product.slug}`}
        image={product.coverImage}
      />

      <section className="pb-24 pt-32 sm:pt-36">
        <div className="container-shell">
          <Link
            to="/asset-store"
            className="focus-ring inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-slate-400 transition hover:text-brand-300"
          >
            <FiArrowLeft /> All Asset Store tools
          </Link>

          <div className="mt-7 flex items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-ink-900 via-[#071a35] to-ink-950 p-3 sm:p-5">
            <img
              src={product.coverImage}
              alt={`${product.title} marketing preview`}
              className="aspect-[3/2] w-full rounded-2xl object-contain object-center"
            />
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_340px]">
            <div>
              <div className="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[0.14em]">
                <span className="rounded-full border border-brand-400/25 bg-brand-400/10 px-3 py-1 text-brand-300">{product.category}</span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-slate-400">v{product.version}</span>
                <span className="rounded-full border border-amber-400/20 bg-amber-400/[0.08] px-3 py-1 text-amber-200">{product.status}</span>
              </div>

              <h1 className="mt-5 font-display text-4xl font-bold text-white sm:text-5xl">
                {product.title}
              </h1>

              <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
                {product.description}
              </p>

              <h2 className="mt-10 font-display text-2xl font-semibold text-white">What it includes</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {product.features.map((feature) => (
                  <div key={feature} className="glass-panel flex gap-3 rounded-2xl p-4 text-sm leading-6 text-slate-300">
                    <FiCheckCircle className="mt-1 shrink-0 text-brand-300" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.025] p-5">
                <h2 className="font-display text-xl font-semibold text-white">Important</h2>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  This tool performs static project analysis and guided optimization. It does not replace Unity Profiler and cannot guarantee a specific FPS improvement. Final performance should be validated on representative target devices.
                </p>
              </div>
            </div>

            <aside className="space-y-5">
              <div className="glass-panel rounded-3xl p-6">
                <h2 className="font-display text-xl font-semibold text-white">Compatibility</h2>
                <dl className="mt-5 space-y-4 text-sm">
                  <div>
                    <dt className="text-slate-500">Unity</dt>
                    <dd className="mt-1 text-slate-200">{product.unityVersions.join(", ")}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Render pipeline</dt>
                    <dd className="mt-1 text-slate-200">{product.renderPipelines.join(", ")}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Target platforms</dt>
                    <dd className="mt-1 text-slate-200">{product.platforms.join(", ")}</dd>
                  </div>
                </dl>
              </div>

              <div className="glass-panel rounded-3xl p-6">
                <h2 className="font-display text-xl font-semibold text-white">Resources</h2>
                <div className="mt-5 flex flex-col gap-3">
                  <a
                    href={product.documentationUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="focus-ring inline-flex items-center justify-center gap-2 rounded-xl bg-brand-400 px-4 py-3 font-semibold text-ink-950"
                  >
                    <FiBookOpen /> User guide
                  </a>

                  <Link
                    to="/support"
                    className="focus-ring inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 font-semibold text-white"
                  >
                    <FiLifeBuoy /> Support
                  </Link>

                  {product.assetStoreUrl && (
                    <a
                      href={product.assetStoreUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="focus-ring inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 font-semibold text-white"
                    >
                      <FiExternalLink /> Asset Store listing
                    </a>
                  )}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

export default AssetStoreProductPage;
