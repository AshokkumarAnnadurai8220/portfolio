import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { Navbar, smoothScrollTo } from "@/components/nav/Navbar";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

describe("Navbar Component", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("renders desktop navigation links with correct accessible labels", () => {
    render(<Navbar />);
    expect(screen.getByRole("navigation", { name: "Main Navigation" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Home" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "About" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Projects" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Contact" })).toBeInTheDocument();
  });

  it("opens mobile drawer when hamburger toggle is clicked", () => {
    render(<Navbar />);
    const openBtn = screen.getByRole("button", { name: "Open main menu" });
    fireEvent.click(openBtn);
    expect(screen.getByRole("dialog", { name: "Mobile Navigation" })).toBeInTheDocument();
  });

  it("closes mobile drawer when close button is clicked", () => {
    render(<Navbar />);
    const openBtn = screen.getByRole("button", { name: "Open main menu" });
    fireEvent.click(openBtn);
    const closeBtn = screen.getByRole("button", { name: "Close menu" });
    fireEvent.click(closeBtn);
    expect(screen.queryByRole("dialog", { name: "Mobile Navigation" })).not.toBeInTheDocument();
  });

  it("smoothScrollTo triggers window.scrollTo with smooth behavior", () => {
    const scrollToMock = vi.fn();
    vi.stubGlobal("scrollTo", scrollToMock);

    const div = document.createElement("div");
    div.id = "about";
    vi.spyOn(div, "getBoundingClientRect").mockReturnValue({
      top: 500,
      bottom: 600,
      left: 0,
      right: 0,
      width: 100,
      height: 100,
      x: 0,
      y: 500,
      toJSON: () => {},
    });
    document.body.appendChild(div);

    smoothScrollTo("about");
    expect(scrollToMock).toHaveBeenCalledWith(
      expect.objectContaining({ behavior: "smooth" })
    );

    document.body.removeChild(div);
  });
});
