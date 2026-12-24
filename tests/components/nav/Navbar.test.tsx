import { render, screen, fireEvent, act } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Navbar, smoothScrollTo, DEFAULT_NAV_ITEMS } from "@/components/nav/Navbar";

type ObserverCallback = (entries: IntersectionObserverEntry[]) => void;

let observerCallback: ObserverCallback;
const mockObserve = vi.fn();
const mockDisconnect = vi.fn();

beforeEach(() => {
  vi.stubGlobal(
    "IntersectionObserver",
    vi.fn(function (cb: ObserverCallback) {
      observerCallback = cb;
      return {
        observe: mockObserve,
        disconnect: mockDisconnect,
        unobserve: vi.fn(),
      };
    })
  );
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("Navbar Component", () => {
  it("renders all navigation items correctly", () => {
    render(<Navbar />);
    DEFAULT_NAV_ITEMS.forEach((item) => {
      const links = screen.getAllByRole("link", { name: item.label });
      expect(links.length).toBeGreaterThan(0);
    });
  });

  it("opens and closes the mobile drawer when clicking the toggle button and close button", () => {
    render(<Navbar />);
    const openBtn = screen.getByRole("button", { name: /open main menu/i });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    fireEvent.click(openBtn);
    expect(screen.getByRole("dialog", { name: /mobile navigation/i })).toBeInTheDocument();

    const closeBtn = screen.getByRole("button", { name: /close menu/i });
    fireEvent.click(closeBtn);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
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

  it("updates active section highlight dynamically via IntersectionObserver", () => {
    const aboutElem = document.createElement("div");
    aboutElem.id = "about";
    document.body.appendChild(aboutElem);

    render(<Navbar />);

    act(() => {
      observerCallback([
        {
          target: aboutElem,
          isIntersecting: true,
          intersectionRatio: 0.9,
        } as unknown as IntersectionObserverEntry,
      ]);
    });

    const aboutLinks = screen.getAllByRole("link", { name: "About" });
    const activeLink = aboutLinks.find((el) => el.getAttribute("aria-current") === "page");
    expect(activeLink).toBeDefined();

    document.body.removeChild(aboutElem);
  });
});
