import React from "react";
import { render, screen } from "@testing-library/react";
import Background from "./Background";

const ENTRIES = [
  { time: "2026 - Present", title: "Current role", location: "A", description: "a", current: true },
  { time: "2020 - 2026", title: "Past role", location: "B", description: "b" },
];

test("marks only the current role as now and lists it first", () => {
  render(<Background background={ENTRIES} />);
  const titles = screen.getAllByRole("heading").map((h) => h.textContent);
  expect(titles).toEqual(["Current role", "Past role"]);
  expect(screen.getAllByText("Now")).toHaveLength(1);
});
