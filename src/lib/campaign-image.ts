const bundledImages: Record<string, { previous: string; webp: string }> = {
  "digital-classrooms-slum-youth": {
    previous: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80",
    webp: "/campaigns/digital-classrooms.webp",
  },
  "mission-poshan-child-nutrition": {
    previous: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1200&q=80",
    webp: "/campaigns/mission-poshan.webp",
  },
  "winter-warmth-drive-2026": {
    previous: "/campaigns/winter-relief.jpg",
    webp: "/campaigns/winter-relief.webp",
  },
};

export function campaignImage({ slug, image }: { slug: string; image: string }) {
  const bundled = bundledImages[slug];
  return bundled?.previous === image ? bundled.webp : image;
}
