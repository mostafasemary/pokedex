import { State } from "./state.js";
export async function commandExplore(
    state: State,
    ...args: string[]
): Promise<void> {
    const location = args[0];
    if (!location) {
        console.log("please enter the location of the pokemon!!");
        return;
    }
    console.log(`Exploring ${location}...`);
    const pokemons = await state.pokeAPI.fetchLocation(location);
    console.log(`Found Pokemon:`);

    for (const pokemon of pokemons.pokemon_encounters) {
        console.log(` - ${pokemon.pokemon.name}`);
    }
}
