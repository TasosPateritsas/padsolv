import { teamMembers } from "@/data/team";

export type StatId = "engineers" | "projects" | "years" | "inHouse";

export type Stat = {
  id: StatId;
  value: number;
  suffix: "" | "+" | "%";
};

/** Main mobile lines shown in the footer and contact sections: Despoina first, then Pantelis. Numbers live in data/team.ts. */
export const mainPhones = (["despoina", "pantelis"] as const).flatMap((id) => {
  const member = teamMembers.find((candidate) => candidate.id === id);
  return member ? [member] : [];
});

const stats: readonly Stat[] = [
  { id: "engineers", value: 3, suffix: "" },
  { id: "projects", value: 20, suffix: "+" },
  { id: "years", value: 6, suffix: "+" },
  { id: "inHouse", value: 100, suffix: "%" },
];

/** Public site origin. Override with NEXT_PUBLIC_SITE_URL for another deployment. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://padsolv.com";

export const site = {
  name: "PADsolv",
  url: SITE_URL,
  email: "info@padsolv.com",
  founders: ["Despoina Ntolka", "Pantelis Karamailis", "Anastasis Pateritsas"] as const,
  location: { en: "Athens, Greece", el: "Αθήνα, Ελλάδα" },
  colors: {
    dark: "#0B3B30",
    brand: "#0F6E56",
    brandHover: "#0C5C48",
    mint: "#9FE3CF",
    light: "#F7FAF8",
    tint: "#E1F5EE",
    tintFooter: "#DCF0E7",
    tintSoft: "#EDF7F2",
    white: "#FFFFFF",
    heading: "#14181A",
    body: "#5B6B66",
    meta: "#71807B",
    border: "#D8E0DC",
  },
  stats,
  booking: {
    provider: "calendly",
    calendlyUrl: "https://calendly.com/padsolv/30min",
    durationMin: 30,
  },
  google: {
    profileUrl: "https://www.google.com/maps/search/?api=1&query=Genesis%20Athens",
    reviewUrl: "https://www.google.com/maps/search/?api=1&query=Genesis%20Athens",
  },
  images: {
    howWeWorkBg: "/contact/how-we-work.jpg",
    contactBand: ["/contact/stats-portrait.png", "/contact/stats-workspace.png"],
    teamGroup: "",
  },
  video: {
    // TODO: replace with real team video before launch
    src1080: "/video/team-placeholder.mp4",
    src720: "",
    poster: "/video/team-placeholder-poster.jpg",
    captions: { en: "", el: "" },
    chapters: [
      { seconds: 0, label: { en: "Who are we?", el: "Ποιοι είμαστε;" } },
      { seconds: 45, label: { en: "Why did we start PADsolv?", el: "Γιατί ξεκινήσαμε την PADsolv;" } },
      {
        seconds: 90,
        label: { en: "What is it like to work with us?", el: "Πώς είναι να δουλεύει κανείς μαζί μας;" },
      },
      {
        seconds: 135,
        label: { en: "What kind of projects do we love?", el: "Τι projects αγαπάμε;" },
      },
    ],
  },
} as const;
