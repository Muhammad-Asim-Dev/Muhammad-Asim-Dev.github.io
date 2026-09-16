export const publisherProfile = {
  displayName: "Muhammad Asim",
  supportEmail: "masimpersonal21@gmail.com",
  websiteUrl: "https://muhammad-asim-dev.github.io/",
  supportUrl: "https://muhammad-asim-dev.github.io/#/support",
};

export const assetStoreProducts = [
  {
    slug: "mobile-performance-optimizer",
    title: "Mobile Performance Optimizer",
    category: "Tools / Utilities",
    status: "In review",
    version: "1.0.1",
    summary:
      "A focused Unity Editor tool for finding and fixing common Android and iOS mobile optimization issues.",
    description:
      "Mobile Performance Optimizer helps Unity developers scan mobile projects, review actionable optimization findings, apply recommended or custom category-based fixes, verify changes after Apply, and export reports.",
    coverImage:
      "/asset-store/mobile-performance-optimizer/cover.png",
    iconImage:
      "/asset-store/mobile-performance-optimizer/icon.png",
    documentationUrl:
      "/asset-store/mobile-performance-optimizer/Mobile_Performance_Optimizer_User_Guide_v1.0.1.pdf",
    assetStoreUrl: "",
    platforms: ["Android", "iOS"],
    renderPipelines: ["URP"],
    unityVersions: ["Unity 6.x"],
    features: [
      "Texture, material, mesh/model, audio, URP, quality and build checks",
      "Recommended and custom optimization values",
      "Category-specific batch fixes",
      "Apply, verify, re-scan and revert workflow",
      "Full project, scene, folder and selected-asset scan scopes",
      "HTML, CSV and JSON reports",
    ],
    supportNotes:
      "For support, include your Unity version, render pipeline version, target platform, and the exact issue or screenshot.",
  },
];

export function getAssetStoreProduct(slug) {
  return assetStoreProducts.find(
    (product) => product.slug === slug,
  );
}
