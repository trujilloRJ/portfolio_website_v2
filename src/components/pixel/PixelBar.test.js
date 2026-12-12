import React from "react";
import { render } from "@testing-library/react";
import PixelBar from "./PixelBar";

const countFilled = (container) => container.querySelectorAll("rect.fill-accent").length;

test.each([
  [0.5, 10, 5],
  [0.73, 20, 15],
  [-1, 10, 0],
  [2, 10, 10],
])("value %p with %p blocks fills %p blocks", (value, blocks, expected) => {
  const { container } = render(<PixelBar value={value} blocks={blocks} />);
  expect(countFilled(container)).toBe(expected);
});

test("always renders every block", () => {
  const { container } = render(<PixelBar value={0.3} blocks={12} />);
  expect(container.querySelectorAll("rect")).toHaveLength(12);
});
