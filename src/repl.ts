import { State } from "./state.js";
export function cleanInput(input: string): string[] {
    const words = input.replace(/\s+/g, " ").trim().toLowerCase().split(" ");
    return words[0] === "" ? [] : words;
}

export function startREPL(state: State) {
    state.readline.prompt();
    state.readline.on("line", async (input) => {
        const words = cleanInput(input);
        if (words.length === 0) {
            state.readline.prompt();
            return;
        }
        const commands = state.commands;
        const cmd = commands[words[0]];
        const args = words.slice(1);
        if (cmd === undefined) {
            console.log("Unknown command");
        } else {
            try {
                await cmd.callback(state, ...args);
            } catch (err) {
                if (err instanceof Error) {
                    console.log(err.message);
                }
            }
        }
        state.readline.prompt();
    });
}
