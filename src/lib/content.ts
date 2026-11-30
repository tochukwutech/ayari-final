import hero from "@/assets/hero.jpg";
import experiences from "@/assets/experiences.jpg";
import creative from "@/assets/creative.jpg";
import releases from "@/assets/releases.jpg";
import people1 from "@/assets/people-1.jpg";
import people2 from "@/assets/people-2.jpg";
import people3 from "@/assets/people-3.jpg";

/**
 * AYARI LOGO — plain files in `public/brand/`.
 * `src` is the black version used on light surfaces; `srcOnDark` is the white
 * version used wherever the header sits over a dark surface.
 * To change the logo, overwrite those two files (keep the same names and the
 * same 420x265 shape). The tab icon is a separate file: `public/favicon.png`.
 */
export const siteLogo: { src: string; srcOnDark?: string; alt: string } = {
  src: "/brand/ayari-logo-black.png",
  srcOnDark: "/brand/ayari-logo-white.png",
  alt: "Ayari",
};

export const siteSections = {
  experiences: false,
} as const;

/** Page addresses currently switched off, e.g. ["/experiences"]. */
export const hiddenPages: string[] = Object.entries(siteSections)
  .filter(([, visible]) => !visible)
  .map(([name]) => `/${name}`);


export const images = { hero, experiences, creative, releases, people1, people2, people3 };

/** The three connected areas of Ayari's work. */
export const pillars = [
  {
    no: "02",
    section: "creative",
    title: "Creative & Marketing",
    italic: "ideas with a pulse",
    body: "Concepts, visual direction, campaigns, social content and promotion that build an audience around the work — not just a launch day.",
    items: ["Concepts", "Visual direction", "Campaigns", "Social content", "Promotion", "Audience building"],
    image: creative,
    alt: "A creative director studying a purple and black moodboard wall in a studio",
  },
  {
    no: "03",
    section: "collaborations",
    title: "Collaborations & Releases",
    italic: "made together, made to keep",
    body: "Artist and brand partnerships, sponsorships and limited-edition products that let a moment live on after the doors close.",
    items: ["Artist partnerships", "Brand partnerships", "Sponsorships", "Limited editions"],
    image: releases,
    alt: "A purple t-shirt, art print and record sleeve displayed on a black plinth",
  },
] as const;

export const visiblePillars = pillars
  .filter((p) => !hiddenPages.includes(`/${p.section}`))
  .map((p, i) => ({ ...p, no: String(i + 1).padStart(2, "0") }));


export type WorkCategory = "experiences" | "creative" | "collaborations" | "releases";

/** Selected Ayari projects and experiences. */
export const projects: {
  slug: string;
  title: string;
  type: string;
  category: WorkCategory;
  collaborators: string;
  role: string;
  description: string;
  image: string;
  alt: string;
}[] = [
  { slug: "night-market-pop-up", title: "Pop Up Market", type: "Pop-up", category: "experiences", collaborators: "Circle Mall", role: "Concept, production, programming, marketing", description: "A youth-driven market experience bringing together emerging brands, small businesses, creatives and young entrepreneurs. Shopping, food, entertainment and interactive activities create a lively day out and give independent businesses a place to meet new customers.", image: "/photos/popup-crowd.jpg", alt: "People browsing racks at the pop-up" },
];

/**
 * Ayari-owned experiences. Leave `upcoming` empty until real event info exists.
 * Add `date`, `location` and `ticketUrl` only when confirmed.
 */
export type GalleryPhoto = {
  image: string;
  alt: string;
  caption?: string;
  /** Optional clip. When set, the gallery plays this video instead of showing
   * the `image` still — `image` becomes the poster frame and the thumbnail. */
  video?: string;
};

/** Photo galleries for selected Ayari projects. */
export const workGalleries: Record<string, GalleryPhoto[]> = {
  "night-market-pop-up": [
  { image: "/photos/ayokuti.jpg", alt: "Ayokuti" },
  { image: "/photos/clothstand1.jpg", alt: "Clothing stand" },
  { image: "/photos/concert1.jpg", alt: "Concert" },
  { image: "/photos/concert2.jpg", alt: "Concert" },
  { image: "/photos/concert3.jpg", alt: "Concert" },
  { image: "/photos/crfx.jpg", alt: "Market photo" },
  { image: "/photos/crowd.jpg", alt: "Crowd at the market" },
  { image: "/photos/crowd2.jpg", alt: "Crowd at the market" },
  { image: "/photos/crowd3.jpg", alt: "Crowd at the market" },
  { image: "/photos/dto1.jpg", alt: "Market photo" },
  { image: "/photos/dto2.jpg", alt: "Market photo" },
  { image: "/photos/dto3.jpg", alt: "Market photo" },
  { image: "/photos/env1.jpg", alt: "Market environment" },
  { image: "/photos/env2.jpg", alt: "Market environment" },
  { image: "/photos/evening1.jpg", alt: "Evening at the market" },
  { image: "/photos/evening2.jpg", alt: "Evening at the market" },
  { image: "/photos/food-stand.jpg", alt: "Food stand" },
  { image: "/photos/foodstand1.jpg", alt: "Food stand" },
  { image: "/photos/full-stand.jpg", alt: "Market stand" },
  { image: "/photos/hairguy.jpg", alt: "Hair vendor" },
  { image: "/photos/idafyn.jpg", alt: "Market photo" },
  { image: "/photos/party1.jpg", alt: "Party at the market" },
  { image: "/photos/passby.jpg", alt: "Visitors passing by" },
  { image: "/photos/popup-crowd.jpg", alt: "Crowd at the pop-up" },
  { image: "/photos/popup-hd-img.jpg", alt: "Pop-up market" },
  { image: "/photos/popupoutdoormain.jpg", alt: "Outdoor pop-up market" },
  { image: "/photos/runor.jpg", alt: "Market photo" },
  { image: "/photos/scotty1.jpg", alt: "Market photo" },
  { image: "/photos/scotty2.jpg", alt: "Market photo" },
  { image: "/photos/somayina1.jpg", alt: "Market photo" },
  { image: "/photos/somayina2.jpg", alt: "Market photo" },
  { image: "/photos/somayina3.jpg", alt: "Market photo" },
  { image: "/photos/stand1.jpg", alt: "Market stand" },
  { image: "/photos/stand2.jpg", alt: "Market stand" },
  { image: "/photos/suya-stand.jpg", alt: "Suya stand" },
  { image: "/photos/teni_dto.jpg", alt: "Market photo" },
  { image: "/photos/vendor-stand1.jpg", alt: "Vendor stand" },
  { image: "/photos/vendor-stand3.jpg", alt: "Vendor stand" },
  { image: "/photos/vendor-stand4.jpg", alt: "Vendor stand" },
  { image: "/photos/vendor-stand5.jpg", alt: "Vendor stand" },
  { image: "/photos/vendor-stand6.jpg", alt: "Vendor stand" },
  { image: "/photos/xyzstand.jpg", alt: "Market stand" },
],
  // "season-campaign": [{ image: creative, alt: "Placeholder: studio moodboard" }],
  // "artist-capsule": [
  //   { image: people3, alt: "Placeholder: screen printing a poster" },
  //   { image: releases, alt: "Placeholder: print and apparel display" },
  // ],
  // "limited-edition-drop": [{ image: releases, alt: "Placeholder: limited edition product display" }],
  // "listening-session": [{ image: people2, alt: "Placeholder: DJ and crowd" }],
  // "opening-night": [
  //   { image: people1, alt: "Placeholder: guests at an art opening" },
  //   { image: people3, alt: "Placeholder: artist at work" },
  // ],
};


/**
 * PLACEHOLDER CONTACT — replace with real details. Leave `href` empty until confirmed;
 * empty entries render as plain "Placeholder" text, not links.
 */
export const contactDetails = {
  inquiriesEmail: "ayaricollective@gmail.com",
  socials: [
    { label: "Instagram", href: "https://instagram.com/ayari" },
    { label: "TikTok", href: "https://tiktok.com/@ayari" },
    { label: "X", href: "https://x.com/ayari" },
  ],
};

/**
 * MEET THE AYARI TEAM — shown at the bottom of the About page.
 * Add a person: copy one block. Remove a person: delete their block.
 * `photo` is optional: put a file in `public/team/` and write "/team/name.jpg".
 * Without a photo, their initials are shown instead.
 */
export type TeamMember = { name: string; role: string; bio?: string; photo?: string; email?: string };
export const team: TeamMember[] = [
  { name: "Stephanie Adams", role: "CEO", bio: "Leads Ayari’s vision and direction.", email: "tsemayeadams@gmail.com" },
  { name: "David Offor", role: "Operational Head", bio: "Creative and Business envisionist.", email: "davidoffor19@gmail.com" },
  { name: "Okunenye Olusayo", role: "Experiences Lead", bio: "Leads the planning and delivery of Ayari experiences.", email: "oluokuney3@gmail.com" },
  { name: "Gerald Arazu", role: "Social Media Manager", bio: "Hard working, enthusiastic, and optimistic. Gerald always tends to get the work done.", email: "geraldarazu09@gmail.com" },
  { name: "Daniella Olagunju", role: "Influencer and PR Coordinator", bio: "Coordinates influencer relations and public relations for Ayari.", email: "lifewdaniella.ol@gmail.com" },
  { name: "Aliyah Olalere", role: "Publicity and Promotional Outreach", bio: "Connects Ayari’s work with audiences and collaborators.", email: "aliyahisnot4u@gmail.com" },
  { name: "Jeremiah Oguntubi", role: "Designer and Editor", bio: "Shapes Ayari’s visual content through design and editing.", email: "jerryoguntubi@gmail.com" },
];

/**
 * VENDORS OF THE WEEK — the 3-tier leaderboard shown on the Vendors page
 * and the Announcements page. Update the names each week.
 * `rank` 1 = top spot, 2 = second, 3 = third. `note` is optional.
 */
export type VendorOfTheWeek = { rank: 1 | 2 | 3; name: string; note?: string };
export const vendorsOfTheWeek: { week: string; vendors: VendorOfTheWeek[] } = { week: "", vendors: [] };

/**
 * ANNOUNCEMENTS — newest first. Add a block to post, delete to remove.
 */
export const announcements: { title: string; date: string; body: string }[] = [
  { title: "Ayari just launched!", date: "01/12/2026", body: "Ayari just launched, and it can never be a lovely experience without your favorite brands! Get your favorite brands on baord by suggesting it to them" },
];
