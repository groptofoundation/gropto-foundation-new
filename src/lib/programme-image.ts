const originalProgrammeImages: Record<string, string> = {
  "mission-poshan": "photo-1488521787991-ed7bbaae773c",
  "shiksha-setu": "photo-1509062522246-3755977927d7",
  "swasthya-raksha": "photo-1576091160399-112ba8d25d1d",
  "kaushal-vikas": "photo-1573496359142-b8d87734a5a2",
  "aapda-sahayata": "photo-1544717305-2782549b5136",
};

export function programmeImage({ slug, image }: { slug: string; image: string }) {
  const original = originalProgrammeImages[slug];
  return original && image === `https://images.unsplash.com/${original}?auto=format&fit=crop&w=1200&q=80`
    ? `/programmes/${slug}.webp`
    : image;
}
