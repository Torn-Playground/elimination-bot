import { expect, test } from "bun:test";
import { buildTeamSeries, formatNumber } from "../src/lib/services/activity-chart";

test("formatNumber adds thousand separators", () => {
    expect(formatNumber(1234567)).toBe("1,234,567");
});

test("buildTeamSeries stops a team's series at its eliminated snapshot", () => {
    const t0 = new Date(1000);
    const t1 = new Date(2000);
    const t2 = new Date(3000);
    const { series, maxValue, from, to } = buildTeamSeries([
        { teamId: 1, name: "Alpha", eliminated: false, t: t0, v: 10 },
        { teamId: 2, name: "Beta", eliminated: false, t: t0, v: 5 },
        { teamId: 1, name: "Alpha", eliminated: true, t: t1, v: 20 },
        { teamId: 1, name: "Alpha", eliminated: false, t: t2, v: 99 },
    ]);

    expect(series).toHaveLength(2);
    expect(series[0].name).toBe("Alpha");
    expect(series[0].points).toEqual([
        { t: 1000, v: 10 },
        { t: 2000, v: 20 },
    ]);
    expect(series[1].points).toEqual([{ t: 1000, v: 5 }]);
    expect(maxValue).toBe(20);
    expect(from).toBe(1000);
    expect(to).toBe(2000);
});

test("buildTeamSeries uses the latest name for a team", () => {
    const { series } = buildTeamSeries([
        { teamId: 1, name: "Old", eliminated: false, t: new Date(1000), v: 1 },
        { teamId: 1, name: "New", eliminated: false, t: new Date(2000), v: 2 },
    ]);
    expect(series[0].name).toBe("New");
});
