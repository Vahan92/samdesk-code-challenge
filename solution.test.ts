import { isSafe, isReallySafe } from "./solution";

describe("Advent of Code Day 2: Red-Nosed Reports", () => {
  describe("Part 1: isSafe", () => {
    it("should return true for safely decreasing levels", () => {
      expect(isSafe([7, 6, 4, 2, 1])).toBe(true);
    });

    it("should return false for jumps greater than 3", () => {
      expect(isSafe([1, 2, 7, 8, 9])).toBe(false);
      expect(isSafe([9, 7, 6, 2, 1])).toBe(false);
    });

    it("should return false for mixed directions", () => {
      expect(isSafe([1, 3, 2, 4, 5])).toBe(false);
    });
  });

  describe("Part 2: isReallySafe (Problem Dampener)", () => {
    it("should return true if removing one element fixes a mixed direction", () => {
      // Removing '3' makes it [1, 2, 4, 5] which is safe
      expect(isReallySafe([1, 3, 2, 4, 5])).toBe(true);
    });

    it("should return true if removing one element fixes a bad jump", () => {
      // Removing '4' makes it [8, 6, 4, 1] which is safe
      expect(isReallySafe([8, 6, 4, 4, 1])).toBe(true);
    });
  });
});
