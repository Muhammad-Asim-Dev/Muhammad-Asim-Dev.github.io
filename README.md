# Muhammad Asim Portfolio + Unity Asset Store Publisher Site

This project is the public portfolio and publisher website hosted at:

`https://muhammad-asim-dev.github.io/`

It now contains three public areas:

- Portfolio home: `/#/` (GitHub Pages root also opens the portfolio)
- Asset Store catalog: `/#/asset-store`
- Product support: `/#/support`

The website remains a normal developer portfolio. The Asset Store pages are an additional, reusable product catalog so future Unity tools can be added without redesigning the site.

## Asset Store publisher use

Use these URLs in the Unity Publisher Portal:

- Website: `https://muhammad-asim-dev.github.io/`
- Customer support page: `https://muhammad-asim-dev.github.io/#/support`
- Support email: `masimpersonal21@gmail.com`

The public homepage continues to show relevant Unity work and skills, while the dedicated support page provides product documentation and a clear customer contact path.

## Add another Asset Store product

All publisher products are defined in:

`src/data/assetStoreProducts.js`

To add a future product:

1. Add a new product object to `assetStoreProducts`.
2. Give it a unique `slug`.
3. Put its public images/manual under `public/asset-store/<slug>/`.
4. Set `assetStoreUrl` after the product is published.
5. Set `status` to `Live`, `In review`, `Coming soon`, or another accurate label.

The Asset Store catalog, product detail routes, homepage showcase, and support page automatically read from the same product data.

## Mobile Performance Optimizer

The first configured product is **Mobile Performance Optimizer v1.0.1**.

Public documentation path:

`/asset-store/mobile-performance-optimizer/Mobile_Performance_Optimizer_User_Guide_v1.0.1.pdf`

When the Asset Store listing becomes public, update only the `assetStoreUrl` field in `src/data/assetStoreProducts.js`.

## Privacy / what visitors can see

This is a public GitHub Pages website. Anything rendered on the public portfolio, Asset Store pages, or support page is visible to visitors.

The portfolio currently loads published project data from Firebase/Firestore. The UI filters public projects using `published == true`, but **Firestore Security Rules are the real security boundary**. This repository does not contain those rules, so verify in Firebase Console that anonymous users cannot read private/draft documents unless you intentionally allow it.

The `/admin` routes are authentication-protected in the UI. Their frontend code is still part of the public JavaScript bundle, which is normal for a client-side app. Do not place passwords, private API secrets, service-account keys, or privileged credentials in frontend source code.

Firebase web configuration values are client identifiers and are normally visible in frontend apps. Access to Firestore and Firebase services must be protected by Firebase Auth and Security Rules.

`.env.local` is ignored by Git through `.gitignore` and should remain uncommitted.

## Development

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
```

## Deployment

The existing GitHub Actions workflow deploys `dist/` to GitHub Pages when changes are pushed to `main`.

Before publishing:

1. Run `npm run build`.
2. Open the deployed homepage.
3. Open `/#/asset-store`.
4. Open `/#/support`.
5. Test the PDF user guide link.
6. Test the support email link.
7. Confirm no draft/private project data is publicly accessible through Firestore.
