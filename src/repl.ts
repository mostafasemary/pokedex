import { createInterface } from "node:readline";
import { commandExit } from "./command_exit.js";
import { getCommands } from "./commands.js";
export function cleanInput(input: string): string[] {
    const words = input.replace(/\s+/g, " ").trim().toLowerCase().split(" ");
    return words;
}

export function startREPL() {
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > ",
    });
    rl.prompt();
    rl.on("line", (input) => {
        const words = cleanInput(input);
        if (words.length === 0) {
            rl.prompt();
            return;
        }
        const commands = getCommands();
        const cmd = commands[words[0]];
        if (cmd === undefined) {
            console.log("Unknown command");
        } else {
            try {
                cmd.callback(commands);
            } catch (err) {
                if (err instanceof Error) {
                    console.log(err.message);
                }
            }
        }
        rl.prompt();
    });
}
