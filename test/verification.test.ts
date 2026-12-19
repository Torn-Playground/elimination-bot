import { expect, test } from "bun:test";
import { formatSuccessMessage } from "../src/lib/services/verification";

const base = {
    verified: true as const,
    nickname: "Alice [123]",
    renamed: true,
    appliedVerifiedRole: true,
    inCompetition: true,
    appliedTeamRole: true,
};

test("formatSuccessMessage reports no warnings when everything applied", () => {
    expect(formatSuccessMessage("42", base)).toBe("Verified <@42> as **Alice [123]**.");
});

test("formatSuccessMessage lists each failed step", () => {
    const message = formatSuccessMessage("42", {
        ...base,
        renamed: false,
        appliedVerifiedRole: false,
        appliedTeamRole: false,
    });
    expect(message).toContain("Could not update nickname");
    expect(message).toContain("Could not add the verified role");
    expect(message).toContain("Could not apply the team role");
});
