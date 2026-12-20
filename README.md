# Pokedex CLI

An interactive command-line Pokedex built with TypeScript and Node.js. It uses the [PokéAPI](https://pokeapi.co/) to let you browse Pokémon world location areas, explore which Pokémon appear in each area, attempt to catch Pokémon, and inspect the ones in your collection—backed by an in-memory TTL cache.

## Features

- **Interactive REPL** (`Pokedex > `) with input normalization and argument parsing
- **Location Pagination** (`map` and `mapb`) to page forward and backward through PokéAPI location areas
- **Area Exploration** (`explore <area>`) to list Pokémon encounters in a location
- **Catching Mechanics** (`catch <pokemon>`) using each Pokémon's `base_experience` to determine catch odds
- **Pokémon Inspection** (`inspect <pokemon>`) to view height, weight, base stats, and types of caught Pokémon
- **In-Memory Caching** with automatic periodic cleanup to avoid redundant API requests

## Prerequisites

- **Node.js** `22.15.0` (see [`.nvmrc`](.nvmrc))
- **npm**

## Getting Started

1. **Clone the repository**

   ```bash
   git clone https://github.com/mostafasemary/pokedex.git
   cd pokedex
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Build and start the CLI**

   ```bash
   npm run dev
   ```

## Available Scripts

| Script | Command | Description |
| --- | --- | --- |
| `npm run dev` | `npx tsc && node dist/main.js` | Compiles TypeScript and starts the Pokedex REPL |
| `npm run build` | `npx tsc` | Compiles source files from `src/` into `dist/` |
| `npm start` | `node dist/main.js` | Runs the compiled application |
| `npm test` | `vitest --run` | Runs unit tests with Vitest |

## Commands

Once the REPL starts, you can run the following commands:

| Command | Usage | Description |
| --- | --- | --- |
| `help` | `help` | Displays a help message and lists all commands |
| `map` | `map` | Displays the next 20 location areas in the Pokémon world |
| `mapb` | `mapb` | Displays the previous 20 location areas |
| `explore` | `explore <location-area>` | Lists all Pokémon found in the specified location area |
| `catch` | `catch <pokemon-name>` | Throws a Pokéball at the specified Pokémon |
| `inspect` | `inspect <pokemon-name>` | Shows stats and types of a Pokémon you have caught |
| `exit` | `exit` | Stops the cache cleanup timer and exits the Pokedex |

## Example Session

```text
Pokedex > help
Welcome to the Pokedex! 
Usage: 

exit: Exit the Pokedex
help: Displays a help message
map: displays the names of 20 location areas in the Pokemon world.
mapb: displays the previous 20 locations.
explore: list of all the Pokémon in a given area
catch: catching a pokemon
inspect: Inspect a caught Pokemon

Pokedex > map
canalave-city-area
eterna-city-area
...

Pokedex > explore canalave-city-area
Exploring canalave-city-area...
Found Pokemon:
 - tentacool
 - tentacruel
...

Pokedex > catch squirtle
Throwing a Pokeball at squirtle...
squirtle was caught!

Pokedex > inspect squirtle
Name: squirtle
Height: 5
Weight: 90
Stats:
  -hp: 44
  -attack: 48
  -defense: 65
  -special-attack: 50
  -special-defense: 64
  -speed: 43
Types:
  - water

Pokedex > exit
Closing the Pokedex... Goodbye!
```

## Project Structure

```text
.
├── .nvmrc                   # Node.js version (22.15.0)
├── package.json             # Project metadata, scripts, and dependencies
├── tsconfig.json            # Strict TypeScript ESM (nodenext) configuration
└── src/
    ├── main.ts              # Application entry point
    ├── state.ts             # Shared state, command registry, and initState()
    ├── repl.ts              # REPL loop and cleanInput() helper
    ├── repl.test.ts         # Unit tests for input cleaning
    ├── pokeapi.ts           # PokéAPI HTTP client and response types
    ├── pokecache.ts         # Generic in-memory TTL cache with reap interval
    ├── pokecache.test.ts    # Unit tests for Cache behavior and reaping
    ├── command_help.ts      # `help` command handler
    ├── command_exit.ts      # `exit` command handler
    ├── command_map.ts       # `map` and `mapb` command handlers
    ├── command_explore.ts   # `explore` command handler
    ├── command_catch.ts     # `catch` command handler
    └── command_inspect.ts   # `inspect` command handler
```

## How Caching Works

`PokeAPI` (`src/pokeapi.ts`) wraps requests in a `Cache` instance (`src/pokecache.ts`) initialized with a `300_000` ms (5-minute) interval in `initState()`. Responses for location lists, location details, and Pokémon lookups are stored in memory by URL and automatically pruned once older than the cache interval. Exiting via `exit` calls `closeCache()` to clear the background interval cleanly.

## License

ISC
