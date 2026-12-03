import type { CuratedCollection } from "@/types/download";
import { artwork } from "./artwork";

export const collections: CuratedCollection[] = [
  {
    id: "col-1",
    slug: "indie-creator-suite",
    title: "Indie Creator & Studio Suite",
    subtitle: "Build, model, paint, record, and ship",
    description:
      "A complete cross-platform workstation of verified open-source tools for 3D modeling, digital illustration, game development, audio mastering, and live capture.",
    accentHue: "violet",
    coverImage: artwork.blenderCover,
    itemSlugs: ["godot-engine", "blender", "krita", "obs-studio", "audacity"],
  },
  {
    id: "col-2",
    slug: "tactical-command",
    title: "Grand Strategy & Automation",
    subtitle: "Deep logistics, empire building, and turn-based warfare",
    description:
      "Hand-picked strategy and simulation games built for long-form campaign depth, intricate supply chains, and skirmish replayability.",
    accentHue: "blue",
    coverImage: artwork.zeroAdCover,
    itemSlugs: ["0-ad", "mindustry", "battle-for-wesnoth", "openttd"],
  },
  {
    id: "col-3",
    slug: "desktop-essentials",
    title: "Essential Desktop Toolkit",
    subtitle: "Fast, reliable software for daily workflows",
    description:
      "Dependable, lightweight applications covering file compression, image manipulation, note-taking, and screen recording without bloat.",
    accentHue: "slate",
    coverImage: artwork.obsCover,
    itemSlugs: ["7-zip", "obsidian", "gimp", "obs-studio"],
  },
  {
    id: "col-4",
    slug: "arcade-and-frontiers",
    title: "Arcade, Racing & Open Frontiers",
    subtitle: "Jump-in multiplayer and expansive worlds",
    description:
      "Accessible PC games ranging from high-speed kart circuits and arena battles to procedural voxel exploration and starship trading.",
    accentHue: "violet",
    coverImage: artwork.mindustryCover,
    itemSlugs: ["supertuxkart", "xonotic", "endless-sky", "veloren"],
  },
];
