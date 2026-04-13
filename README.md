# Advent of Code 2024 - Day 2: Red-Nosed Reports

This repository contains my solution for Day 2 of the [Advent of Code 2024](https://adventofcode.com/2024/day/2) challenge. The solution is implemented in **TypeScript** and includes unit tests to ensure logic accuracy.

## The Challenge
The goal was to analyze reactor safety reports. A report is considered **Safe** if:
1. The levels are consistently increasing or consistently decreasing.
2. Any two adjacent levels differ by at least 1 and at most 3.

**Part 2** introduces the "Problem Dampener," which allows a report to be considered safe if removing exactly one level makes it satisfy the rules above.

## Tech Stack
- **Language:** TypeScript
- **Runtime:** Node.js
- **Execution Tool:** [tsx](https://github.com/privatenumber/tsx) (for seamless TypeScript execution)
- **Testing:** Jest + ts-jest

## Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- npm

### Installation
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install