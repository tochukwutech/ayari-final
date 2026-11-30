import { describe, expect, it } from "vitest";
import { projects, workGalleries } from "@/lib/content";

describe("Work galleries", () => {
  it("gives every selected work a unique gallery identifier", () => {
    expect(projects.every(p => p.slug.length > 0)).toBe(true);
    expect(new Set(projects.map(p => p.slug)).size).toBe(projects.length);
  });
  it("provides code-managed photos for every selected work", () => {
    for (const project of projects) {
      const photos = workGalleries[project.slug];
      expect(photos?.length).toBeGreaterThan(0);
      expect(photos?.every(photo => photo.image.length > 0 && photo.alt.length > 0)).toBe(true);
    }
  });
  it("gives every gallery clip a poster frame and a description", () => {
    const clips = Object.values(workGalleries).flat().filter(photo => photo.video);
    expect(clips.length).toBeGreaterThan(0);
    for (const clip of clips) {
      expect(clip.image.length).toBeGreaterThan(0);
      expect(clip.alt.length).toBeGreaterThan(0);
    }
  });
});