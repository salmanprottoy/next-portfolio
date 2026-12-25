import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import HeroSection from "@/components/sections/HeroSection";

describe("hero — visitor-facing researcher portfolio actions", () => {
  const renderHero = () =>
    render(
      <HeroSection
        name="Md Salman Hossan Prottoy"
        titleA="AI Researcher"
        titleB="Software Engineer"
        intro="Researching explainable and grounded LLM interfaces in DESDEO at the University of Jyväskylä."
        imageUrl="/salman-256.webp"
        imageAlt="Md Salman Hossan Prottoy"
        contactEmail="salman.prottoy@gmail.com"
      />
    );

  it("shows the portfolio owner, affiliation, and researcher roles without job-seeking banners", () => {
    renderHero();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/MD SALMAN\s+HOSSAN PROTTOY/);
    expect(screen.getByText("AI Researcher")).toBeInTheDocument();
    expect(screen.getByText("Software Engineer")).toBeInTheDocument();
    expect(screen.getByText(/MSc Artificial Intelligence · University of Jyväskylä/i)).toBeInTheDocument();
    expect(screen.queryByText(/open to/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/available jan/i)).not.toBeInTheDocument();
  });

  it("offers research, CV, ORCID, and contact actions", () => {
    renderHero();
    expect(screen.getByRole("link", { name: /research & work/i })).toHaveAttribute(
      "href",
      "#projects"
    );
    expect(screen.getByRole("link", { name: /^CV$/i })).toHaveAttribute("href", "/api/resume");
    expect(screen.getByRole("link", { name: /ORCID/i })).toHaveAttribute(
      "href",
      "https://orcid.org/0000-0002-8521-1872"
    );
    expect(screen.getByRole("link", { name: /contact/i })).toHaveAttribute(
      "href",
      "mailto:salman.prottoy@gmail.com"
    );
  });

  it("renders the interactive XAI & RAG Live Trace panel", () => {
    renderHero();
    expect(screen.getByText(/XAI × RAG Live Trace/i)).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /XAI thesis/i })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tab", { name: /RAG stack/i })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /Go & AWS/i })).toBeInTheDocument();
  });
});
