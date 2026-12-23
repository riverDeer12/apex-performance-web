import { durationLabel, runningMinutes, trainingState } from "./training";

describe("trainingState", () => {
    it("is planned before the start", () => {
        expect(trainingState({ isCompleted: false, startedAt: null })).toBe("planned");
    });

    it("is in progress once started and not completed", () => {
        expect(trainingState({ isCompleted: false, startedAt: "2026-12-23T09:05:00Z" })).toBe("inProgress");
    });

    it("is completed when completed, started or not", () => {
        expect(trainingState({ isCompleted: true, startedAt: null })).toBe("completed");
        expect(trainingState({ isCompleted: true, startedAt: "2026-12-23T09:05:00Z" })).toBe("completed");
    });
});

describe("runningMinutes", () => {
    const now = new Date("2026-12-23T09:28:30Z");

    it("counts whole minutes of a training in progress", () => {
        expect(runningMinutes({ isCompleted: false, startedAt: "2026-12-23T09:05:00Z" }, now)).toBe(23);
    });

    it("is null for planned and completed trainings", () => {
        expect(runningMinutes({ isCompleted: false, startedAt: null }, now)).toBeNull();
        expect(runningMinutes({ isCompleted: true, startedAt: "2026-12-23T09:05:00Z" }, now)).toBeNull();
    });

    it("never goes below zero when the phone's clock is ahead", () => {
        expect(runningMinutes({ isCompleted: false, startedAt: "2026-12-23T09:30:00Z" }, now)).toBe(0);
    });
});

describe("durationLabel", () => {
    it("shows minutes under an hour and hours with minutes from then on", () => {
        expect(durationLabel(23)).toBe("23 min");
        expect(durationLabel(60)).toBe("1 h 00 min");
        expect(durationLabel(503)).toBe("8 h 23 min");
    });
});
