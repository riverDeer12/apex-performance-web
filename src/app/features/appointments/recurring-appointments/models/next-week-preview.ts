// Answer of GET recurring-appointments/next-week/preview: what generating next week's
// schedule would make, the same plan the generation uses.
export type PlannedSkip = "NoCredits" | "SlotTaken";

export interface PlannedAppointment {
    startTime: string;
    endTime: string;
    type: string;
    // Clients who get the appointment, one credit each.
    clients: string[];
    // Clients skipped for lack of credits; the others still get it.
    clientsWithoutCredits: string[];
    // Null when it is made.
    skipped: PlannedSkip | null;
}

export interface NextWeekPreview {
    appointments: PlannedAppointment[];
    appointmentsToMake: number;
    credits: number;
}
