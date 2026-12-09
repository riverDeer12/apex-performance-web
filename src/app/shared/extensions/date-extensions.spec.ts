import { DateExtensions } from "./date-extensions";
import { DayOfWeek } from "../../enums/day-of-week";

describe("DateExtensions", () => {
  it("puts a time of day on the date of the base", () => {
    expect(DateExtensions.addTimeToDate(new Date(2026, 11, 9, 23, 59), "07:30")).toEqual(new Date(2026, 11, 9, 7, 30, 0, 0));
    expect(DateExtensions.addTimeToDate(new Date(2026, 11, 9), "18:05:45")).toEqual(new Date(2026, 11, 9, 18, 5, 45, 0));
  });

  it("returns the seven days of the week from Monday by default", () => {
    // 2026-12-09 is a Wednesday.
    const week = DateExtensions.getWeekDates(new Date(2026, 11, 9, 15, 0));

    expect(week.length).toBe(7);
    expect(week[0]).toEqual(new Date(2026, 11, 7));
    expect(week[6]).toEqual(new Date(2026, 11, 13));
  });

  it("can start the week on another day and crosses months", () => {
    const week = DateExtensions.getWeekDates(new Date(2026, 11, 2), 0);

    expect(week[0]).toEqual(new Date(2026, 10, 29));
    expect(week[0].getDay()).toBe(0);
    expect(week[6]).toEqual(new Date(2026, 11, 5));
  });

  it("lists weekdays starting from the chosen first day", () => {
    const days = DateExtensions.getWeekDays(DayOfWeek.Monday);

    expect(days.map((x) => x.name)).toEqual(["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]);
    expect(days[6].value).toBe(DayOfWeek.Sunday);
    expect(DateExtensions.getWeekDays(DayOfWeek.Sunday)[0].value).toBe(DayOfWeek.Sunday);
  });
});
