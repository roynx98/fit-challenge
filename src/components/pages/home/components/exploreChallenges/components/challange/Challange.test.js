import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BareChallange } from "./Challange";

jest.mock("utils/url.utils", () => ({
  getUrl: jest.fn((url) => url),
}));

describe("Challange", () => {
  const mockChallengeData = {
    id: "challenge-1",
    name: "30-Day Core Challenge",
    description: "Strengthen your core with daily exercises",
    thumbnail: "thumbnails/challenges/core.avif",
    statsByUser: {},
    difficulty: "Intermediate",
    dueDate: "2024-01-31",
  };

  const mockPageContext = {
    changePage: jest.fn(),
  };

  const mockJoinChallenge = jest.fn();
  const mockUserId = "user-123";

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should call joinChallenge with correct data when Join Challenge button is clicked", async () => {
    render(
      <BareChallange
        userId={mockUserId}
        challengeData={mockChallengeData}
        joinChallenge={mockJoinChallenge}
        pageContext={mockPageContext}
      />
    );

    const joinButton = screen.getByText(/join challange/i);

    userEvent.click(joinButton);

    expect(mockJoinChallenge).toHaveBeenCalledWith("challenge-1", "user-123");
    expect(mockJoinChallenge).toHaveBeenCalledTimes(1);
  });

});
