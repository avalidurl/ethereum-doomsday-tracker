/** @vitest-environment jsdom */
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Essay } from "./Essay";
import { BANNED_PUBLIC_COPY_PHRASES } from "../data/evidenceSnapshot";

afterEach(() => cleanup());

describe("Essay public copy", () => {
  it("does not render outdated ingest/reference-only jargon", () => {
    const { container } = render(<Essay year={2035} scenario="orderly" onScenario={() => {}} />);
    const text = (container.textContent || "").toLowerCase();
    for (const phrase of BANNED_PUBLIC_COPY_PHRASES) {
      expect(text).not.toContain(phrase.toLowerCase());
    }
    expect(text).not.toMatch(/\bingest/i);
    expect(text).not.toContain("reference only / not ingested");
    // positive clarity anchors
    expect(text).toMatch(/19 sources reviewed in full/);
    expect(text).toMatch(/not quantitatively fitted/);
    expect(text).toMatch(/harness is not run on this site/);
    // v0.3.5: blog vs paper EVMbench numbers credited separately
    expect(text).toMatch(/the blog post: 117 curated vulnerabilities/);
    expect(text).toMatch(/the paper pdf: 120 vulnerabilities/);
    expect(text).toMatch(/kept out of the base-layer estimate/);
    // v0.3.6: context/narrative items clearly labelled
    expect(text).toMatch(/unofficial/);
    expect(text).toMatch(/narrative only/);
    expect(text).toMatch(/19,397/);
    // v0.3.7: headline scope + classical/AI-found cluster + milestone refresh
    expect(text).toMatch(/covers only (those two channels: )?quantum theft and client failures/);
    expect(text).toMatch(/ethereum l1 is not at risk/);
    expect(text).toMatch(/merged a fix \(pr #10569\)/);
    expect(text).toMatch(/0\.40%/);
    expect(text).toMatch(/iacr eprint 2026\/1916/);
    expect(text).toMatch(/plausibly\) post-ai/);
    // v0.3.8: P8 roadmap copy + P9 classical-hazard narrative, no odds change
    expect(text).toMatch(/formally\s+declined for inclusion/);
    expect(text).toMatch(/eip-8483/);
    expect(text).toMatch(/named izar/);
    expect(text).toMatch(/pqfast/);
    expect(text).toMatch(/a target,\s+not a fixed date/);
    expect(text).toMatch(/not\s+a substitute for the migration assumption/);
    expect(text).toMatch(/no public\s+algorithm, runtime or reproduction/);
    expect(text).toMatch(/limit mass slashing/);
    expect(text).toMatch(/2030\.10 \/ 2033\.21 \/ 2037\.73/);
    expect(text).not.toMatch(/both pages are now out of date/);
  });
});
