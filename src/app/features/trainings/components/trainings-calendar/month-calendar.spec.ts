import { dayKey, monthTitle, monthWeeks, weekdayNames } from "./month-calendar";
import { trainingImportFileKind, trainingImportMessage } from "../../models/training-import";

describe("month calendar", () => {
    it("starts December 2026 on a Tuesday, in five weeks", () => {
        const weeks = monthWeeks(2026, 11);
        expect(weeks.length).toBe(5);
        expect(weeks.every((week) => week.length === 7)).toBeTrue();
        expect(weeks[0][0]).toBeNull();
        expect(dayKey(weeks[0][1]!)).toBe("2026-12-01");
        expect(dayKey(weeks[4][3]!)).toBe("2026-12-31");
        expect(weeks.flat().filter((x) => x).length).toBe(31);
    });

    it("starts June 2026 on a Monday", () => {
        expect(dayKey(monthWeeks(2026, 5)[0][0]!)).toBe("2026-06-01");
    });

    it("names the weekdays from Monday", () => {
        const names = weekdayNames("en-US");
        expect(names.length).toBe(7);
        expect(names[0]).toBe("Mon");
        expect(names[6]).toBe("Sun");
    });

    it("capitalises the month title", () => {
        expect(monthTitle(2026, 11, "en-US")).toBe("December 2026");
        expect(monthTitle(2026, 11, "hr-HR").charAt(0)).toBe("P");
    });
});

describe("training import file", () => {
    it("knows Excel, CSV and Numbers files", () => {
        expect(trainingImportFileKind("Treninzi.XLSX")).toBe("xlsx");
        expect(trainingImportFileKind("treninzi.csv")).toBe("csv");
        expect(trainingImportFileKind("Treninzi.numbers")).toBe("numbers");
        expect(trainingImportFileKind("treninzi.xls")).toBeNull();
        expect(trainingImportFileKind("treninzi")).toBeNull();
    });

    it("shows the API's message without its code", () => {
        expect(trainingImportMessage("1001 Nedostaju stupci: Datum")).toBe("Nedostaju stupci: Datum");
        expect(trainingImportMessage("Bez koda")).toBe("Bez koda");
    });
});
