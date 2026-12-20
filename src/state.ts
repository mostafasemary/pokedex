import { createInterface, type Interface } from "readline";
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { PokeAPI, Pokemon } from "./pokeapi.js";
import { commandMap, commandMapb } from "./command_map.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";
export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
    readline: Interface;
    commands: Record<string, CLICommand>;
    pokeAPI: PokeAPI;
    caughtPokemon: Record<string, Pokemon>;
    nextLocationsURL: string | null;
    prevLocationsURL: string | null;
};

export function initState(): State {
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > ",
    });
    return {
        readline: rl,
        commands: {
            exit: {
                name: "exit",
                description: "Exit the Pokedex",
                callback: commandExit,
            },
            help: {
                name: "help",
                description: "Displays a help message",
                callback: commandHelp,
            },
            map: {
                name: "map",
                description:
                    "displays the names of 20 location areas in the Pokemon world.",
                callback: commandMap,
            },
            mapb: {
                name: "mapb",
                description: "displays the previous 20 locations.",
                callback: commandMapb,
            },
            explore: {
                name: "explore",
                description: "list of all the Pokémon in a given area",
                callback: commandExplore,
            },
            catch: {
                name: "catch",
                description: "catching a pokemon",
                callback: commandCatch,
            },
            inspect: {
                name: "inspect",
                description: "Inspect a caught Pokemon",
                callback: commandInspect,
            },
            pokedex: {
                name: "pokedex",
                description: " keep track of all the Pokemon you've caught.",
                callback: commandPokedex,
            },
        },
        caughtPokemon: {},
        pokeAPI: new PokeAPI(300_000),
        nextLocationsURL: null,
        prevLocationsURL: null,
    };
}
