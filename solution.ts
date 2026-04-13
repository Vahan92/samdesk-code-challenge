import * as fs from 'fs';

export function isSafe(levels: number[]): boolean {
    const diffs: number[] = [];
    for (let i = 0; i < levels.length - 1; i++) {
        diffs.push(levels[i + 1] - levels[i]);
    }

    const isIncreasing = diffs.every(d => d >= 1 && d <= 3);
    const isDecreasing = diffs.every(d => d >= -3 && d <= -1);

    return isIncreasing || isDecreasing;
}

export function isReallySafe(levels: number[]): boolean {
    if (isSafe(levels)) {
        return true;
    }

    for (let i = 0; i < levels.length; i++) {
        const dampenedReport = [...levels.slice(0, i), ...levels.slice(i + 1)];
        if (isSafe(dampenedReport)) {
            return true;
        }
    }

    return false;
}

/**
 * Main execution function
 */
function solve(): void {
    try {
        // This looks for input.txt in your C:\Users\vahan\Desktop\media\studies\projects\Samdesk folder
        const data = fs.readFileSync('input.txt', 'utf-8');
        const lines = data.trim().split('\n');

        let part1SafeCount = 0;
        let part2SafeCount = 0;

        lines.forEach(line => {
            if (!line.trim()) return;
            const report = line.trim().split(/\s+/).map(Number);

            if (isSafe(report)) part1SafeCount++;
            if (isReallySafe(report)) part2SafeCount++;
        });

        console.log("--- RESULTS ---");
        console.log(`Part 1 (Safe Reports): ${part1SafeCount}`);
        console.log(`Part 2 (Safe with Dampener): ${part2SafeCount}`);
        console.log("---------------");

    } catch (error) {
        console.error("Error: Could not find or read input.txt", error);
    }
}

// Call the function directly
solve();