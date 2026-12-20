import { Cache } from "./pokecache.js";
import { describe, expect, test } from "vitest";

describe("Cache", () => {
    test("add to cache", () => {
        const cache = new Cache(5000);
        try {
            cache.add("pikachu", "pik");
            expect(cache.get<string>("pikachu")).toBe("pik");
        } finally {
            cache.stopReapLoop();
        }
    });

    test("replace", () => {
        const cache = new Cache(5000);
        try {
            cache.add("pikachu", "pik");
            cache.add("pikachu", "pic");
            expect(cache.get<string>("pikachu")).toBe("pic");
        } finally {
            cache.stopReapLoop();
        }
    });

    test("missing key", () => {
        const cache = new Cache(5000);
        try {
            expect(cache.get<string>("mew")).toBeUndefined();
        } finally {
            cache.stopReapLoop();
        }
    });

    test("two keys", () => {
        const cache = new Cache(5000);
        try {
            cache.add("pikachu", "pik");
            cache.add("hogo", "pik");
            expect(cache.get<string>("pikachu")).toBe("pik");
            expect(cache.get<string>("hogo")).toBe("pik");
        } finally {
            cache.stopReapLoop();
        }
    });

    test("Test Reaping", async () => {
        const cache = new Cache(100);
        try {
            cache.add("pikachu", "pik");
            expect(cache.get<string>("pikachu")).toBe("pik");
            await expect.poll(() => cache.get("pikachu")).toBeUndefined();
        } finally {
            cache.stopReapLoop();
        }
    });
});
