import fs from "fs";

/**
 * Provides context for running a specific day's code with its input.
 * @param {Number} day Date of the problem the code is trying to solve.
 * @param {Number} part Part of the day's problem (1 or 2).
 * @param {(string) => void} code The function which is trying to solve the day's problem.
 * @param {any} testOutput The expected solution when running the code with the example input.
 */
export function context(day, part, code, testOutput = null) {
    const inputFilename = testOutput ? `test${part}.txt` : "input.txt";
    const input = fs.readFileSync(`days/day${String(day).padStart(2, "0")}/${inputFilename}`, "utf-8");
    console.log(`----- Day ${day} Part ${part} Start -----`);
    const output = code(input);
    console.log(`----- Day ${day} Part ${part} Output -----`);
    console.log(output);
    if (testOutput !== null && output === testOutput) {
        console.log(`✅ Test passed!`);
    }
    console.log(`----- Day ${day} Part ${part} End -----`);
}