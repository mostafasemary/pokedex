import { State } from "./state.js";
export async function commandPokedex(state: State): Promise<void> {
    const pokemons = state.caughtPokemon;
    console.log("Your Pokedex:");
    for (const pokemon of Object.values(pokemons)) {
        console.log(` - ${pokemon.name}`);
    }
}
