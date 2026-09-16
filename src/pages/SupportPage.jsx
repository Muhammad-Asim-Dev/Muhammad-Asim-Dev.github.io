import {
  FiBookOpen,
  FiCheckCircle,
  FiExternalLink,
  FiMail,
  FiMessageCircle,
} from "react-icons/fi";
import { Link } from "react-router-dom";

import PageSeo from "../components/PageSeo";
import {
  assetStoreProducts,
  publisherProfile,
} from "../data/assetStoreProducts";

function SupportPage() {
  return (
    <>
      <PageSeo
        title="Product Support"
        description="Support and documentation for Unity Asset Store tools published by Muhammad Asim."
        path="#/support"
      />

      <section className="pb-24 pt-32 sm:pt-36">
        <div className="container-shell">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-400/25 bg-brand-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-300">
              <FiMessageCircle /> Product Support
            </div>

            <h1 className="text-balance font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Help for my Unity Asset Store tools.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Use the documentation first for setup and common questions. If you still need help, send a support email with enough technical context to reproduce the issue.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-5">
              {assetStoreProducts.map((product) => (
                <article key={product.slug} className="glass-panel rounded-3xl p-6 sm:p-7">
                  <div className="flex items-start gap-4">
                    <img src={product.iconImage} alt="" className="h-14 w-14 rounded-2xl object-cover" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-300">{product.category}</p>
                      <h2 className="mt-1 font-display text-2xl font-semibold text-white">{product.title}</h2>
                      <p className="mt-2 text-sm text-slate-500">Version {product.version} · {product.status}</p>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-7 text-slate-400">{product.supportNotes}</p>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={product.documentationUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="focus-ring inline-flex items-center gap-2 rounded-xl bg-brand-400 px-4 py-2.5 text-sm font-semibold text-ink-950"
                    >
                      <FiBookOpen /> Open user guide
                    </a>
                    <Link
                      to={`/asset-store/${product.slug}`}
                      className="focus-ring inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white"
                    >
                      Product details <FiExternalLink />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <aside className="space-y-5">
              <div className="glass-panel rounded-3xl p-6 sm:p-7">
                <h2 className="font-display text-2xl font-semibold text-white">Email support</h2>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  For technical support, bug reports, or package questions, contact:
                </p>

                <a
                  href={`mailto:${publisherProfile.supportEmail}`}
                  className="focus-ring mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-400 to-accent-500 px-5 py-3 font-semibold text-ink-950"
                >
                  <FiMail /> {publisherProfile.supportEmail}
                </a>
              </div>

              <div className="glass-panel rounded-3xl p-6 sm:p-7">
                <h2 className="font-display text-xl font-semibold text-white">Include this in your message</h2>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-400">
                  {[
                    "Product name and version",
                    "Unity Editor version",
                    "Render pipeline and version",
                    "Android or iOS target",
                    "Steps to reproduce the issue",
                    "Relevant Console error or screenshot",
                  ].map((item) => (
                    <li key={item} className="flex gap-3">
                      <FiCheckCircle className="mt-1 shrink-0 text-brand-300" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

export default SupportPage;
