import { expect, test } from "bun:test";
import { toTornUser } from "../src/lib/services/torn";

test("toTornUser maps v2 profile and competition team", () => {
    expect(
        toTornUser({
            profile: { id: 7, name: "Alice" },
            competition: { name: "Elimination", team: "Alpha" },
        }),
    ).toEqual({ id: 7, name: "Alice", competition: { team: "Alpha" } });
});

test("toTornUser falls back to top-level team when competition is Elimination", () => {
    expect(
        toTornUser({ profile: { id: 7, name: "Alice" }, name: "Elimination", team: "Beta" }),
    ).toEqual({
        id: 7,
        name: "Alice",
        competition: { team: "Beta" },
    });
});

test("toTornUser ignores non-Elimination competition and missing profile", () => {
    expect(
        toTornUser({
            profile: { id: 7, name: "Alice" },
            competition: { name: "Other", team: "Gamma" },
        }),
    ).toEqual({ id: 7, name: "Alice", competition: undefined });
    expect(toTornUser({ name: "no profile" })).toBeNull();
});
