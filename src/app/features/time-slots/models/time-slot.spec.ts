import { DayOfWeek } from "../../../enums/day-of-week";
import { TimeSlot } from "./time-slot";

describe("TimeSlot.dayName", () => {
  it("returns the English day name for a numeric day (coach endpoint)", () => {
    const slot = Object.assign(new TimeSlot(), { day: DayOfWeek.Monday });
    expect(slot.dayName).toBe("Monday");
  });

  it("returns the day name as is when the API sends it as text (admin endpoint)", () => {
    const slot = Object.assign(new TimeSlot(), { day: "Tuesday" as unknown as DayOfWeek });
    expect(slot.dayName).toBe("Tuesday");
  });
});
