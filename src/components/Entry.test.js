import React from "react";
import { render, screen } from "@testing-library/react";
import { EntryList, EntryRow } from "./Entry";

const renderRow = (props) =>
  render(
    <EntryList>
      <EntryRow label="2024" title="A paper" {...props} />
    </EntryList>
  );

test("renders the title as an external link when href is given", () => {
  renderRow({ href: "https://example.org/paper" });
  expect(screen.getByRole("link", { name: /A paper/ })).toHaveAttribute("href", "https://example.org/paper");
});

test("renders the title as plain text without href", () => {
  renderRow({});
  expect(screen.queryByRole("link")).not.toBeInTheDocument();
});
