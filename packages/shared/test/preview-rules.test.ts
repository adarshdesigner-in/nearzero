import { describe, expect, test } from "bun:test";
import {
  DEFAULT_PREVIEW_SETTINGS,
  previewBases,
  previewLimitNote,
  previewTriggerLabel,
  readPreviewSettings,
} from "../src/preview-rules.ts";

describe("preview rules", () => {
  test("readPreviewSettings returns defaults for non-objects and clamps limits", () => {
    expect(readPreviewSettings(null)).toEqual(DEFAULT_PREVIEW_SETTINGS);
    expect(readPreviewSettings({ limit: 99 }).limit).toBe(10);
    expect(readPreviewSettings({ limit: 0 }).limit).toBe(1);
    expect(readPreviewSettings({ limit: 2.6 }).limit).toBe(3);
  });

  test("readPreviewSettings trims, deduplicates, and filters branch names and booleans", () => {
    const parsed = readPreviewSettings({
      enabled: "yes",
      forks: 1,
      beforeCommand: true,
      baseBranches: [" main ", "", "main", 42, "dev"],
    });
    expect(parsed.enabled).toBe(false);
    expect(parsed.forks).toBe(false);
    expect(parsed.beforeCommand).toBe(true);
    expect(parsed.baseBranches).toEqual(["main", "dev"]);
  });

  test("previewBases falls back to the app branch when no base branches are configured", () => {
    expect(previewBases(DEFAULT_PREVIEW_SETTINGS, "main")).toEqual(["main"]);
    expect(previewBases({ ...DEFAULT_PREVIEW_SETTINGS, baseBranches: ["release", "main"] }, "dev")).toEqual([
      "release",
      "main",
    ]);
  });

  test("previewLimitNote pluralizes open previews properly", () => {
    expect(previewLimitNote(1)).toBe("No preview: this app already has 1 open preview.");
    expect(previewLimitNote(3)).toBe("No preview: this app already has 3 open previews.");
  });

  test("previewTriggerLabel formats numbered and unnumbered previews", () => {
    expect(previewTriggerLabel(42)).toBe("Preview #42");
    expect(previewTriggerLabel(null)).toBe("Preview");
  });
});
