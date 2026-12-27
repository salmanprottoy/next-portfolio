import { describe, it, expect } from "vitest";
import { impactStats, Experience, Educations, Skills } from "./portfolio.config";
import { Projects } from "./projects";

describe("portfolio data contract — seam: public exports from app/data/*", () => {
  it("impactStats leads with the hard, verifiable numbers", () => {
    expect(impactStats).toHaveLength(4);
    const values = impactStats.map((s) => s.value);
    // Independent ground truth: the published F1 result and the
    // zero-downtime / endpoint-share claims from the experience entries.
    expect(values).toContain("93.1%");
    expect(values).toContain("0");
    expect(values).toContain("40%");
    expect(values).toContain("4+");
    // Vague counts removed — the concrete numbers live in the ledger instead.
    expect(values).not.toContain("100+");
    expect(values).not.toContain("3+");
  });

  it("Projects has 9 entries led by research, includes Kestrel/Stratum/BabelGate, RAG uses Multi-LLM, and public repos have sourceUrls", () => {
    expect(Projects).toHaveLength(9);
    expect(Projects[0].kind).toBe("research");
    expect(Projects[0].sourceUrl).toBe("https://github.com/salmanprottoy/DESDEO");
    expect(Projects[1].kind).toBe("research");
    expect(Projects[1].sourceUrl).toBe("https://link.springer.com/chapter/10.1007/978-981-19-2445-3_51");

    const kestrel = Projects.find((p) => p.title.includes("Kestrel"));
    expect(kestrel).toBeDefined();
    expect(kestrel!.sourceUrl).toBe("https://github.com/salmanprottoy/kestrel");
    expect(kestrel!.metric).toBe("3.12 ms");

    const stratum = Projects.find((p) => p.title.includes("Stratum"));
    expect(stratum).toBeDefined();
    expect(stratum!.sourceUrl).toBe("https://github.com/salmanprottoy/stratum");
    expect(stratum!.metric).toBe("90.0%");

    const babelgate = Projects.find((p) => p.title.includes("BabelGate"));
    expect(babelgate).toBeDefined();
    expect(babelgate!.sourceUrl).toBe("https://github.com/salmanprottoy/babelgate");
    expect(babelgate!.metric).toBe("1.66x");

    const rag = Projects.find((p) => p.title === "Production RAG platform");
    expect(rag).toBeDefined();
    expect(rag!.metric).toBe("Multi-LLM");
    expect(rag!.metricLabel).toBe("retrieval");
    expect(rag!.metric).not.toBe("500+");
    // independent literal: tags contain RAG stack
    expect(rag!.tags).toEqual(expect.arrayContaining(["RAG", "LLMs", "Vector search"]));

    const picky = Projects.find((p) => p.title.includes("Picky"));
    expect(picky).toBeDefined();
    expect(picky!.sourceUrl).toBe("https://github.com/khawajaawais1/picky-berry-assistant");
  });

  it("Experience has 2 consolidated roles in chronological order Sep 2023—Jun 2026 first", () => {
    expect(Experience).toHaveLength(2);
    expect(Experience[0].date).toBe("Sep 2023 — Jun 2026");
    expect(Experience[0].company).toContain("Brand Cloud");
    expect(Experience[1].date).toBe("Nov 2021 — Aug 2023");
    expect(Experience[1].company).toContain("W3 Engineers");
  });

  it("Skills expose AI/ML seam with Vector Search and Multi-Agent Systems", () => {
    const names = Skills.map((s) => s.name);
    expect(names).toEqual(expect.arrayContaining(["RAG", "Vector Search", "Multi-Agent Systems", "NLP"]));
    expect(names).not.toContain("RAG Pipelines"); // old name removed
  });
});
