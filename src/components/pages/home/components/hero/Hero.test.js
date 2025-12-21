import React from "react";
import { render, screen } from "@testing-library/react";
import { HeroBare } from "./Hero";

describe("Hero", () => {
  it("should show the user name", () => {
    const mockUserData = {
      name: "John",
    };

    render(<HeroBare currentUserData={mockUserData} />);

    expect(screen.getByText(/Ready to Sweat, John\?/i)).toBeInTheDocument();
  });
});
