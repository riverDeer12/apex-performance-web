import { trainingCreditMessage } from "./training";
import { translations } from "../../../i18n/translations";

describe("trainingCreditMessage", () => {
    it("says how many credits are left when one was taken", () => {
        expect(trainingCreditMessage({ outcome: "Taken", creditsLeft: 4 }))
            .toEqual({ severity: "info", key: "trainings.credit.taken", count: 4 });
    });

    it("warns when the client had no credits", () => {
        expect(trainingCreditMessage({ outcome: "NoCredits", creditsLeft: 0 })?.severity).toBe("warn");
    });

    it("explains why no credit was taken", () => {
        expect(trainingCreditMessage({ outcome: "AppointmentCharged", creditsLeft: 5 })?.key)
            .toBe("trainings.credit.appointmentCharged");
        expect(trainingCreditMessage({ outcome: "AlreadyTakenToday", creditsLeft: 5 })?.key)
            .toBe("trainings.credit.alreadyTakenToday");
    });

    it("says nothing for clients without credits and for an older API", () => {
        expect(trainingCreditMessage({ outcome: "NotUsed", creditsLeft: null })).toBeNull();
        expect(trainingCreditMessage(undefined)).toBeNull();
        expect(trainingCreditMessage(null)).toBeNull();
    });

    it("has every message in every language", () => {
        const keys = ["summary", "taken", "appointmentCharged", "alreadyTakenToday", "noCredits", "returned"]
            .map(x => `trainings.credit.${x}`);
        for (const language of ["en", "hr", "it", "de"] as const)
            for (const key of keys)
                expect(translations[language][key]).withContext(`${language} ${key}`).toBeTruthy();
        expect(translations.hr["trainings.credit.taken"]).toContain("{count}");
    });
});
