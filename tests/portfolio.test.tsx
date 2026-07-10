import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { App } from "../src/App";
import { projects } from "../src/data/projects";
import { profile } from "../src/data/portfolio";
import { researchItems } from "../src/data/research";

describe("portfolio", () => {
  it("renders the correct hero name", () => {
    render(<App />);
    expect(screen.getByRole("heading", { level: 1, name: profile.name })).toBeInTheDocument();
  });

  it("navigation links point to valid sections", () => {
    render(<App />);
    const nav = screen.getByRole("navigation", { name: /primary/i });
    const links = within(nav).getAllByRole("link");

    links.forEach((link) => {
      const href = link.getAttribute("href");
      expect(href).toMatch(/^#/);
      expect(document.querySelector(href as string)).toBeTruthy();
    });
  });

  it("project filters work", async () => {
    render(<App />);
    expect(screen.getByText("Shopify AI Automation POC")).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "Vision" }));

    expect(screen.getByText("HeartGuard ECG Image Analysis")).toBeInTheDocument();
    expect(screen.queryByText("Shopify AI Automation POC")).not.toBeInTheDocument();
  });

  it("every project card has a valid GitHub URL", () => {
    for (const project of projects) {
      expect(project.githubUrl).toMatch(/^https:\/\/github\.com\/Antriksh-22\/[A-Za-z0-9_.-]+/);
      expect(project.githubUrl).not.toBe("#");
    }
  });

  it("resume link points to the correct PDF", () => {
    render(<App />);
    expect(screen.getByRole("link", { name: /resume/i })).toHaveAttribute("href", "/Antriksh_Dubey_Resume.pdf");
  });

  it("research items never use published status", () => {
    expect(researchItems.map((item) => String(item.status))).not.toContain("published");
  });

  it("contact form validates required fields", async () => {
    render(<App />);
    await userEvent.click(screen.getByRole("button", { name: /send message/i }));
    expect(screen.getAllByRole("alert")).toHaveLength(4);
  });

  it("reduced motion preference does not break rendering", () => {
    window.matchMedia = () =>
      ({
        matches: true,
        media: "(prefers-reduced-motion: reduce)",
        onchange: null,
        addListener: () => undefined,
        removeListener: () => undefined,
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
        dispatchEvent: () => false
      }) as MediaQueryList;

    render(<App />);
    expect(screen.getByText("Responsible multimodal AI")).toBeInTheDocument();
  });
});
