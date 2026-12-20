import { State } from "./state.js";

export async function commandMap(state: State) {
    const locations = await state.pokeAPI.fetchLocations(
        state.nextLocationsURL ?? undefined,
    );
    for (let location of locations.results) {
        console.log(location.name);
    }
    state.nextLocationsURL = locations.next;
    state.prevLocationsURL = locations.previous;
}

export async function commandMapb(state: State) {
    if (state.prevLocationsURL === null) {
        console.log("you're on the first page");
        return;
    }
    const locations = await state.pokeAPI.fetchLocations(
        state.prevLocationsURL,
    );
    for (let location of locations.results) {
        console.log(location.name);
    }
    state.nextLocationsURL = locations.next;
    state.prevLocationsURL = locations.previous;
}
