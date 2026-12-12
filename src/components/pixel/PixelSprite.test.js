import React from "react";
import { render, screen } from "@testing-library/react";
import PixelSprite from "./PixelSprite";

const PALETTE = { "#": "fill-ink", o: "fill-accent" };

test("renders one rect per filled cell and skips transparent cells", () => {
  const { container } = render(<PixelSprite rows={["#.o", ".#."]} palette={PALETTE} />);
  expect(container.querySelectorAll("rect")).toHaveLength(3);
});

test("sizes the viewBox to the widest row", () => {
  const { container } = render(<PixelSprite rows={["##", "####"]} palette={PALETTE} />);
  expect(container.querySelector("svg")).toHaveAttribute("viewBox", "0 0 4 2");
});

test("exposes the title as an image label", () => {
  render(<PixelSprite rows={["#"]} palette={PALETTE} title="chip" />);
  expect(screen.getByRole("img", { name: "chip" })).toBeInTheDocument();
});

test("hides untitled sprites from assistive technology", () => {
  const { container } = render(<PixelSprite rows={["#"]} palette={PALETTE} />);
  expect(container.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
});
