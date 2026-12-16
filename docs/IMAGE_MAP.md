# Image asset map

The source artwork (16 PNGs, 1672×941) is kept outside the repo in `../source-images/`.
`node scripts/build-images.cjs` converts it to WebP in `public/images/` (about 38 MB of source images become about 4 MB of WebP files)
and cuts the seven industry tiles out of the industry illustration.

| Published file | Source PNG | Used in (homepage) |
|---|---|---|
| `hero-ai-headquarters.webp` | `a_cinematic_ultra_detailed_futuristic_corporate_a` | A · Hero background (slow Ken Burns drift) and J · Final CTA background. Also used for `public/og.png` |
| `command-center-hub.webp` | `a_highly_detailed_futuristic_sci_fi_control_center` | B · AI Intelligence Command Center |
| `ai-workforce-team.webp` | `a_cinematic_futuristic_office_scene_in_ultra_detai` | C · Digital AI Workforce intro |
| `agent-sales.webp` | `a_cinematic_sci_fi_corporate_office_scene_a_sleek` | C · AI Sales Agent |
| `agent-support.webp` | `a_futuristic_cyber_office_scene_a_highly_detailed` | C · AI Customer Support |
| `agent-receptionist.webp` | `a_futuristic_ultra_realistic_sci_fi_office_recept` | C · AI Receptionist |
| `agent-marketing.webp` | `a_detailed_futuristic_sci_fi_tech_office_scene_a` | C · AI Marketing Agent |
| `agent-operations.webp` | `a_cinematic_futuristic_office_command_center_scene` | C · AI Operations Manager |
| `agent-hr.webp` | `a_highly_detailed_futuristic_office_scene_a_close` | C · AI HR Specialist |
| `agent-finance.webp` | `a_hyper_realistic_futuristic_corporate_office_scen` | C · AI Finance & Administration Specialist |
| `agent-procurement.webp` | `a_cinematic_futuristic_corporate_command_center_sc` | C · AI Procurement Specialist |
| `automation-architecture.webp` | `a_highly_detailed_futuristic_cyber_tech_3d_scene` | D · Enterprise Automation Architecture |
| `industry-solutions.webp` | `a_cinematic_futuristic_digital_illustration_a_cen` | E · Industry Solutions intro |
| `industry-*.webp` (7 tiles) | cut from the industry illustration | E · one card per industry: dental, real estate, HVAC, e-commerce, retail, restaurants, professional |
| `software-showcase.webp` | `a_sleek_high_tech_modern_office_tech_showcase_sce` | F · Software & Technology |
| `strategy-analytics.webp` | `a_futuristic_high_tech_office_command_center_scene` | I · How We Work |
| `team-collaboration.webp` | `a_cinematic_futuristic_office_scene_a_high_tech_c` | G · Services (sticky side visual, desktop only) |

Rules: use only this supplied artwork (no stock photos), and no client software screenshots. Images are served through `next/image` (responsive sizes, lazy loading; the hero is the only `priority` image).
