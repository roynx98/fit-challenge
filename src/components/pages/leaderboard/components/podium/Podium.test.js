import React from "react";
import { render, screen } from "@testing-library/react";
import { PodiumBare } from "./Podium";

describe("Podium", () => {
  it("should display the user with the highest score in the first position", () => {
    const mockTopThree = [
      { id: 1, name: "Alice", points: 150, avatar: "avatar1.png" },
      { id: 2, name: "Bob", points: 120, avatar: "avatar2.png" },
      { id: 3, name: "Charlie", points: 100, avatar: "avatar3.png" },
    ];

    const mockUserContext = {
      userId: 99,
    };

    render(<PodiumBare topThree={mockTopThree} userContext={mockUserContext} />);

    expect(screen.getByText("#1")).toBeInTheDocument();
    expect(screen.getByText("Alice")).toBeInTheDocument();
    expect(screen.getByText("150")).toBeInTheDocument();

    const firstPosition = screen.getByText("#1").closest('div[class*="podiumItem"]');
    expect(firstPosition).toHaveTextContent("Alice");
    expect(firstPosition).toHaveTextContent("150");
  });
 
});
