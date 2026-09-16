# Unity Asset Store Publisher Website Setup

## Publisher Portal fields

Use:

**Website**
`https://muhammad-asim-dev.github.io/`

**Customer Support URL**
`https://muhammad-asim-dev.github.io/#/support`

**Customer Support Email**
`masimpersonal21@gmail.com`

## Why this structure

The homepage remains the professional portfolio and shows relevant Unity work and skills.

The Asset Store catalog provides a reusable home for multiple products:

`https://muhammad-asim-dev.github.io/#/asset-store`

The dedicated support page gives customers one stable URL even when more Asset Store products are added later:

`https://muhammad-asim-dev.github.io/#/support`

## After Mobile Performance Optimizer is approved

Edit `src/data/assetStoreProducts.js`:

- change `status` from `In review` to `Live`
- paste the public Asset Store URL into `assetStoreUrl`

No page redesign is required.

## Future products

Add each future product to the same `assetStoreProducts` array. The catalog and support page will expand automatically.
