import { Cache } from "./pokecache.js";

export class PokeAPI {
    private static readonly baseURL = "https://pokeapi.co/api/v2";
    private cache;
    constructor(cacheInterval: number) {
        this.cache = new Cache(cacheInterval);
    }

    async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
        const url = pageURL ? pageURL : `${PokeAPI.baseURL}/location-area`;
        const cachedData = this.cache.get<ShallowLocations>(url);
        if (cachedData !== undefined) {
            return cachedData;
        }
        const response = await fetch(url, {
            method: "GET",
        });
        const locations = await response.json();
        this.cache.add(url, locations);
        return locations;
    }

    closeCache() {
        this.cache.stopReapLoop();
    }
}

export type ShallowLocations = {
    count: number;
    next: string | null;
    previous: string | null;
    results: {
        name: string;
        url: string;
    }[];
};
