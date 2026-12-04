import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import HeroSection from "@/components/sections/HeroSection";

describe("hero — visitor-facing portfolio actions", () => {
  const renderHero = () =>
    render(
      <HeroSection
        name="Md. Salman Hossan Prottoy"
        titleA="AI Engineer"
        titleB="Full-Stack Software Engineer"
        imageUrl="/salman-256.webp"
        imageAlt="Md. Salman Hossan Prottoy"
        contactEmail="salman.prottoy@gmail.com"
      />
    );

  it("shows the portfolio owner and engineering roles", () => {
    renderHero();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/MD\. SALMAN\s*HOSSAN PROTTOY/);
    expect(screen.getByText("AI Engineer")).toBeInTheDocument();
    expect(screen.getByText("Full-Stack Software Engineer")).toBeInTheDocument();
  });

  it("offers work, resume, and contact actions", () => {
    renderHero();
    expect(screen.getByRole("link", { name: /explore the work/i })).toHaveAttribute(
      "href",
      "#projects"
    );
    expect(screen.getByRole("link", { name: /resume/i })).toHaveAttribute("href", "/api/resume");
    expect(screen.getByRole("link", { name: /let's talk/i })).toHaveAttribute(
      "href",
      "mailto:salman.prottoy@gmail.com"
    );
  });

  it("renders the interactive XAI & RAG Live Trace panel", () => {
    renderHero();
    expect(screen.getByText(/XAI × RAG Live Trace/i)).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /RAG stack/i })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /XAI thesis/i })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /Go & AWS/i })).toBeInTheDocument();
  });
});
