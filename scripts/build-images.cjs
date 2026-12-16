// Converts the supplied source artwork (../source-images, kept outside the repo) into optimised WebP assets in public/images.
// Run: node scripts/build-images.cjs
const sharp = require("sharp");
const path = require("path");
const SRC = path.join(__dirname, "..", "..", "source-images");
const OUT = path.join(__dirname, "..", "public", "images");

// source file prefix -> published name (see docs/IMAGE_MAP.md)
const MAP = {
  a_cinematic_ultra_detailed_futuristic_corporate_a: "hero-ai-headquarters",
  a_highly_detailed_futuristic_sci_fi_control_center: "command-center-hub",
  a_cinematic_futuristic_office_scene_in_ultra_detai: "ai-workforce-team",
  a_cinematic_sci_fi_corporate_office_scene_a_sleek: "agent-sales",
  a_futuristic_cyber_office_scene_a_highly_detailed: "agent-support",
  a_futuristic_ultra_realistic_sci_fi_office_recept: "agent-receptionist",
  a_detailed_futuristic_sci_fi_tech_office_scene_a: "agent-marketing",
  a_cinematic_futuristic_office_command_center_scene: "agent-operations",
  a_highly_detailed_futuristic_office_scene_a_close: "agent-hr",
  a_hyper_realistic_futuristic_corporate_office_scen: "agent-finance",
  a_highly_detailed_futuristic_cyber_tech_3d_scene: "automation-architecture",
  a_cinematic_futuristic_digital_illustration_a_cen: "industry-solutions",
  a_sleek_high_tech_modern_office_tech_showcase_sce: "software-showcase",
  a_cinematic_futuristic_corporate_command_center_sc: "agent-procurement",
  a_futuristic_high_tech_office_command_center_scene: "strategy-analytics",
  a_cinematic_futuristic_office_scene_a_high_tech_c: "team-collaboration",
};

// Industry tiles cut from the industry illustration: [left, top, right, bottom] as fractions of the image.
const TILES = {
  "industry-dental": [0.29, 0.07, 0.46, 0.25],
  "industry-real-estate": [0.54, 0.07, 0.72, 0.25],
  "industry-hvac": [0.76, 0.1, 0.94, 0.31],
  "industry-ecommerce": [0.035, 0.38, 0.24, 0.56],
  "industry-retail": [0.76, 0.38, 0.97, 0.56],
  "industry-restaurants": [0.07, 0.64, 0.28, 0.81],
  "industry-professional": [0.715, 0.63, 0.94, 0.8],
};

(async () => {
  for (const [src, name] of Object.entries(MAP)) {
    const file = path.join(SRC, src + ".png");
    await sharp(file).webp({ quality: 80 }).toFile(path.join(OUT, name + ".webp"));
    if (name === "industry-solutions") {
      const { width, height } = await sharp(file).metadata();
      for (const [tile, [l, t, r, b]] of Object.entries(TILES)) {
        const region = { left: Math.round(l * width), top: Math.round(t * height), width: Math.round((r - l) * width), height: Math.round((b - t) * height) };
        await sharp(file).extract(region).resize({ width: 640 }).webp({ quality: 82 }).toFile(path.join(OUT, tile + ".webp"));
      }
    }
  }
  console.log("done");
})();
