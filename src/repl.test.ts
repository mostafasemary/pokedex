import { cleanInput } from "./repl.js";
import { describe, expect, test } from "vitest";

// describe.each([
//     {
//         input: "  hello  world  ",
//         expected: ["hello", "world"],
//     },
// ])("cleanInput($input)", ({ input, expected }) => {
//     test(`Expected: ${expected}`, () => {
//         // TODO: call cleanInput with the input here
//         const actual = cleanInput(input);
//         expect(actual).toEqual(expected);
//     });
// });
