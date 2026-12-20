import { Pokemon } from "./pokeapi.js";
import { State } from "./state.js";

export async function commandCatch(state: State, ...args: string[]) {
    if (args.length !== 1) {
        console.log("Enter Pokemon's Name Please !");
        return;
    }
    const name = args[0];
    const pokemon = await state.pokeAPI.fetchPokemon(name);
    console.log(`Throwing a Pokeball at ${pokemon.name}...`);
    const roll = Math.floor(Math.random() * pokemon.base_experience);
    if (roll > 50) {
        console.log(`${pokemon.name} escaped!`);
        return;
    }

    console.log(`${pokemon.name} was caught!`);
    state.caughtPokemon[pokemon.name] = pokemon;
}
