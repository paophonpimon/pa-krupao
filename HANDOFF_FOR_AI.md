# AI Handoff Guide — `PA KRUPAO` (`https://pa-krupao.web.app`)

> **Read this file completely before making any edits.**  
> This repository is the live **E-Portfolio / ว.PA website** for **นางสาวพรพิมล พูลสวัสดิ์ (ครูเภา)** at **https://pa-krupao.web.app**, built on the Apple Liquid Glass + Cinematic Motion architecture with real PA data, live Google Drive PDF preview modals, a live Hero Text Customizer, and PA Studio (WYSIWYG).

---

## 1. Identity, Hosting & Sibling Projects (DO NOT OVERWRITE!)
- **Teacher:** นางสาวพรพิมล พูลสวัสดิ์ (**ครูเภา**), ตำแหน่ง ครู วิทยฐานะ -, กลุ่มสาระการเรียนรู้ภาษาไทย
- **School:** โรงเรียนคิชฌกูฏวิทยา อำเภอเขาคิชฌกูฏ จังหวัดจันทบุรี (สพม.จันทบุรี ตราด)
- **Live Hosting URL (THIS REPO):** `https://pa-krupao.web.app`
- **Firebase Project ID:** `decisive-window-262306`
- **Firebase Hosting Site ID:** `pa-krupao` (configured in `firebase.json`)
- **Admin Email (Verified in `firestore.rules`):** `paopornpimon@gmail.com`

### Sibling Projects Sharing Firebase Project `decisive-window-262306`
| Live URL | Role | Firestore Namespace |
|---|---|---|
| `https://kdc-krupao.web.app` | Digital Classroom (KDC KRUPAO) | `pages/home_layout`, `pages/builtin_*`, `site_config/home_bento`, `site_config/resource_links_*`, `courses/*` |
| `https://krupao-pa.web.app` | Legacy PA Website | `pages/pa_rounds_manifest`, `pages/pa_round_*` |
| **`https://pa-krupao.web.app`** | **THIS REPO (New Liquid Glass PA E-Portfolio)** | **Strictly isolated `pa_*` docs listed in Section 2** |

---

## 2. CRITICAL: Firestore Isolation Map (`firestore.rules` Compliant)
NEVER write to KDC's or legacy `krupao-pa`'s Firestore documents! This repo strictly uses these isolated document IDs (all validated by existing `firestore.rules` without modifying rules):

- **`site_config` collection** (uses `slides` list, max 30 items per doc):
  - `site_config/pa_hero_slides` — Live Hero Text Customizer settings (3 slides: text, Thai fonts, sizes, weights, gradients, glow color/strength, spacing, alignment, bg opacity)
  - `site_config/pa_home_bento` — PA Studio home config
  - `site_config/pa_links_core` — Core PDF links (`doc-pa`, `doc-memo`, `doc-sar`, `ch-1`), cover overrides (`cover-doc-pa`, `cover-doc-memo`, `cover-doc-sar`), and teacher portrait (`teacher-portrait`)
  - `site_config/pa_links_aspect1` — Indicator 1.1–1.8 attachment URLs (19 items)
  - `site_config/pa_links_aspect2` — Indicator 2.1–2.4 attachment URLs (7 items)
  - `site_config/pa_links_aspect3` — Indicator 3.1–3.3 attachment URLs (14 items)
- **`pages` collection** (blocks list, max 60 items):
  - `pages/pa_home_layout` — Extra blocks on `/`
  - `pages/pa_builtin_aspects`, `pages/pa_builtin_challenge`, `pages/pa_builtin_innovations`, `pages/pa_builtin_documents`, `pages/pa_builtin_about` — Extra blocks on built-in subpages
  - `pages/pa_custom_*` — Custom dynamic pages (`/p/:slug`). `fetchAllDynamicPages()` and `subscribeToDynamicPages()` in `src/services/pageService.ts` strictly filter `docSnap.id.startsWith('pa_custom_')`.

---

## 3. Codebase Map (Key Files to Know)
- **Data (Single Source of Truth):**
  - `src/data/paData.ts` — All real PA content: profile, workload, leave stats, core docs (with `doc-pa` linked to `https://drive.google.com/file/d/1wN80WbRepdi2QeCirXE7Lmvo0GncmwiU/view`), 15 indicators across Aspects 1–3, 3 Student Achievement & Evaluation Tables (`273` students, `X̄ = 2.88`, `100%` desirable attributes & reading/thinking/writing), PA Challenge (Six Thinking Hats), 12 Innovations/Awards, and 43-item Document Catalog.
  - `src/data/navigation.ts` — Topbar 4 official items (`หน้าแรก`, `ด้านที่ 1 การจัดการชั้นเรียน`, `ด้านที่ 2 การส่งเสริมและสนับสนุนการจัดการเรียนรู้`, `ด้านที่ 3 การพัฒนาตนเองและวิชาชีพ`) + `footerNavigationItems`.
- **Homepage Flow (`src/pages/HomePage.tsx`):**
  1. `src/components/cinematic/CinematicHero.tsx` — 3-slide misty hero (`E-Portfolio`, `ว.PA 3 ด้าน`, `ประเด็นท้าทาย`) + `HeroTextCustomizerDrawer` (live font/color/size/glow/spacing editor for Admin).
  2. `src/components/pa/PaMakerProfileSection.tsx` — "ผู้จัดทำข้อตกลง" + "ภาระงานตามที่ ก.ค.ศ. กำหนด" (clean 2-tone Royal Violet + Champagne Gold editorial style; supports inline Admin photo URL change).
  3. `src/components/pa/PaCoreDocsCoverSection.tsx` — 3-column A4 portrait document covers (`ข้อตกลงในการปฏิบัติงาน (PA)`, `บันทึกข้อความ (SAR)`, `รายงานผลการปฏิบัติงาน (SAR)`) using covers in `public/assets/images/pa-docs/`. Clicking any cover opens `ResourcePreviewModal` with instant Google Drive `/preview` + download.
  4. `src/components/cinematic/CinematicShowcase.tsx` — 8-card showcase (Desktop 4-col grid + shared-element flight modal; Mobile Sticky Stacking Cards).
- **Subpages & Routing (`src/App.tsx`):**
  - `/aspects` (`src/pages/ClassroomsPage.tsx`) — Overview of 3 Aspects + searchable 15-indicator directory
  - `/aspects/:id` (`src/pages/ClassroomDetailPage.tsx`) — 2-pane Aspect workspace (`aspect-1`, `aspect-2`, `aspect-3`, supports `?ind=2.1` query param; renders 3 Student Info Tables on indicator `2.1`)
  - `/challenge` (`src/pages/LessonsPage.tsx`) — Part 2 PA Challenge (Six Thinking Hats + M.5 Mind Mapping research)
  - `/innovations` (`src/pages/MediaPage.tsx`) — Innovations, Research, Awards & Student achievements
  - `/documents` (`src/pages/DownloadsPage.tsx`) — Searchable 43-item PA/SAR document catalog synced across all 4 Firestore link buckets
  - `/about` (`src/pages/AboutPage.tsx`) — Teacher profile, leave stats & G.K.S. workload summary
  - `/admin/login` & `/admin/editor` — Google Sign-In (requires `pa-krupao.web.app` in Firebase Auth Authorized Domains) + PA Studio WYSIWYG editor
- **Services:**
  - `src/services/heroStyleService.ts` — Firestore persistence for `site_config/pa_hero_slides` + 10 Thai Google Fonts (`K2D`, `Prompt`, `Kanit`, `Sarabun`, `Noto Sans Thai`, `Mitr`, `Chakra Petch`, `Charm`, `Sriracha`, `Itim`)
  - `src/services/resourceLinkService.ts` — Multi-bucket link sync + Google Drive `/preview` & direct download URL helpers
  - `src/services/pageService.ts` & `src/services/siteConfigService.ts` — PA-isolated CMS & config services
- **Styling (`src/styles/`):**
  - `bento.css`, `cinematic.css`, `liquid-glass.css` — Core template design system
  - `pa-sections.css` — All PA-specific sections, customizer drawer, editorial tables, 3-column A4 cover grid, and Thai tone-mark headroom protection.

---

## 4. Design Preferences & Hard Rules (Learned from Owner Feedback)
1. **Arabic Numerals (`0–9`) Site-Wide:** Keep `useGlobalThaiNumerals(false)` in `src/App.tsx` — the owner explicitly requested Arabic numerals everywhere instead of Thai digits (`๐–๙`).
2. **Aesthetic Tone:** Clean, refined **Apple Liquid Glass + 2-tone Royal Purple & Champagne Gold**. Avoid rainbow multi-color cards, cluttered emojis, or progress-bar "health bars" on official documents.
3. **Hero Typography:**
   - Keep `E-Portfolio` golden aura `drop-shadow` on `.cine-title-line` (NOT inside an `overflow: hidden` `.cine-word-mask`) so the glow is never clipped into a visible rectangle.
   - Keep `.cine-caption.cine-caption-left.is-open .cine-caption-text { clip-path: none !important; overflow: visible !important; }` so Thai vowels/tone marks are never clipped.
   - Keep `.cine-showcase { margin-top: 0 !important; }` so it never overlaps `PaMakerProfileSection` / `PaCoreDocsCoverSection`.
4. **Responsive Safety:**
   - Keep `overflow-x: clip` (NEVER `overflow-x: hidden`) on `html`, `body`, `.site-shell` so Mobile Sticky Stacking Cards work.
   - Keep `min-width: 0; max-width: 100%;` on `.course-workspace > *` and `.pa-table-panel` so Indicator 2.1 tables scroll smoothly inside `.pa-table-scroll` on mobile (`390×844`) with zero page blowout.
5. **Windows PowerShell 5.1 Rules:**
   - Always use `npm.cmd` and `firebase.cmd` (never bare `npm`/`firebase` `.ps1`).
   - Do NOT use `&&`; use `; if ($LASTEXITCODE -eq 0) { ... }`.
   - Deploy command:
     ```powershell
     npm.cmd run build; if ($LASTEXITCODE -eq 0) { firebase.cmd deploy --only hosting --project decisive-window-262306 }
     ```
