// How the pace of a workout done over a distance is shown: min/km (walking, running),
// min/500 m (rowing and ski ergometers) or km/h (cycling, air bike).
export type PaceType = "PerKm" | "Per500m" | "Kmh";

export class TrainingExerciseSet {
    id!: string;
    order!: number;
    reps?: string | null;
    weight?: number | null;
    // Done right after the previous set without rest, with less weight (drop set).
    // Never true on the first set of an exercise.
    isDropSet?: boolean;
    // How long the set lasted, for exercises done for a time (e.g. plank).
    durationSeconds?: number | null;
    // Distance covered, for workouts with a pace type (e.g. rowing 2000 m).
    distanceMeters?: number | null;
}

export class TrainingExercise {
    id!: string;
    workoutId!: string;
    // Persisted JSON with workout name translations.
    workoutName!: string;
    order!: number;
    note?: string | null;
    sets!: TrainingExerciseSet[];
    // Done right after the previous exercise without rest (superset).
    isSupersetWithPrevious?: boolean;
    // Pace type of the workout, sets with a distance show this pace.
    paceType?: PaceType | null;
}

export class TrainingClient {
    id!: string;
    firstName!: string;
    lastName!: string;
    fullName!: string;
    // Profile picture link, null without a picture.
    pictureUrl?: string | null;
}

export class Training {
    id!: string;
    name!: string;
    date!: string;
    note?: string | null;
    isCompleted!: boolean;
    completedAt?: string | null;
    client!: TrainingClient;
    exercises!: TrainingExercise[];
    createdAt!: string;
    updatedAt!: string;
    // When the training really started and ended, marked by the coach in the apps.
    startedAt?: string | null;
    endedAt?: string | null;
    // Client's heart rate between start and end, from the client's phone:
    // Apple Health on an iPhone, Health Connect on Android.
    heartRate?: TrainingHeartRate | null;
    // Shared by the trainings of clients training at the same time, null on its own.
    sessionId?: string | null;
    // Who created, started, ended and completed it, from the list of trainings (since 23.12.2026).
    signature?: TrainingSignature | null;
    // What saving it did to the client's credits, only in the answer of creating it (since 29.12.2026).
    credit?: TrainingCredit | null;
    // Set by the trainings page when loaded, for its state filter (not from the API).
    state?: TrainingState;
}

// A person in a training's signature. Name is null for studio staff shown to clients ("Studio").
export interface TrainingPerson {
    name: string | null;
    role: "Coach" | "Administrator" | "Client" | "Staff";
}

// Each is null when the step isn't done yet, or was done before the signature was kept.
export interface TrainingSignature {
    createdBy: TrainingPerson | null;
    startedBy: TrainingPerson | null;
    endedBy: TrainingPerson | null;
    completedBy: TrainingPerson | null;
}

// Saved by someone who is neither a coach nor the client (an administrator, the superadmin):
// trainings are saved by the client's coach, so the trainings page marks these to be checked.
export function savedByStaff(training: Pick<Training, "signature">): boolean {
    const role = training.signature?.createdBy?.role;
    return role === "Administrator" || role === "Staff";
}

// Planned: not started; in progress: started and not completed; completed.
export type TrainingState = "planned" | "inProgress" | "completed";

export function trainingState(training: Pick<Training, "isCompleted" | "startedAt">): TrainingState {
    if (training.isCompleted) return "completed";
    return training.startedAt ? "inProgress" : "planned";
}

// Whole minutes a training in progress has been running, null for the other states.
export function runningMinutes(training: Pick<Training, "isCompleted" | "startedAt">, now: Date = new Date()): number | null {
    if (trainingState(training) !== "inProgress") return null;
    return Math.max(0, Math.floor((now.getTime() - new Date(training.startedAt!).getTime()) / 60000));
}

// "23 min" under an hour, "1 h 05 min" from then on.
export function durationLabel(minutes: number): string {
    if (minutes < 60) return `${minutes} min`;
    return `${Math.floor(minutes / 60)} h ${String(minutes % 60).padStart(2, "0")} min`;
}

// The API refuses an end more than 6 hours after the start (a forgotten "End").
export const MAX_TRAINING_HOURS = 6;

// Beats per minute.
export interface TrainingHeartRate {
    min: number;
    max: number;
    average: number;
    // Where the client's phone read it: "apple_health" or "health_connect".
    source?: string | null;
}

// "Apple Health" or "Health Connect" (Mi Fitness, Google Fit, Fitbit, Samsung Health...), null if unknown.
export function heartRateSourceName(source?: string | null): string | null {
    switch (source) {
        case "apple_health": return "Apple Health";
        case "health_connect": return "Health Connect";
        default: return null;
    }
}

// The sources of the heart rates, e.g. "Apple Health · Health Connect".
export function heartRateSourceNames(heartRates: (TrainingHeartRate | null | undefined)[]): string {
    const names = heartRates.map(x => heartRateSourceName(x?.source)).filter((x): x is string => x !== null);
    return [...new Set(names)].join(" · ");
}

// Whole minutes between the start and the end of a training, null while it is not ended.
export function trainingMinutes(training: Pick<Training, "startedAt" | "endedAt">): number | null {
    if (!training.startedAt || !training.endedAt) return null;
    return Math.round((new Date(training.endedAt).getTime() - new Date(training.startedAt).getTime()) / 60000);
}

export interface TrainingExerciseSetRequest {
    reps: string | null;
    weight: number | null;
    // API ignores it on the first set.
    isDropSet: boolean;
    durationSeconds: number | null;
    distanceMeters: number | null;
}

export interface TrainingExerciseRequest {
    workout: string;
    note: string | null;
    sets: TrainingExerciseSetRequest[];
    isSupersetWithPrevious: boolean;
}

export interface TrainingRequest {
    client: string;
    name: string;
    date: string;
    note: string | null;
    isCompleted: boolean;
    // Push notification to the client.
    notifyClient?: boolean;
    exercises: TrainingExerciseRequest[];
}

export interface NumberedSet {
    set: TrainingExerciseSet;
    // Number of the set, null for its drops (they belong to the set above them).
    number: number | null;
}

/**
 * Sets in order with their numbers. Drops are not counted as separate
 * sets, they are shown indented under the set they belong to.
 */
export function numberSets(sets: TrainingExerciseSet[] | null | undefined): NumberedSet[] {
    let number = 0;

    return [...(sets ?? [])]
        .sort((a, b) => a.order - b.order)
        .map((set, index) => {
            const isDrop = index > 0 && !!set.isDropSet;
            if (!isDrop) number++;

            return { set, number: isDrop ? null : number };
        });
}

// "90", "1:30" (min:s) or "1:02:30" (h:min:s).
export const DURATION_PATTERN = /^\s*\d{1,5}(:[0-5]?\d){0,2}\s*$/;

/**
 * Seconds from a duration typed as seconds, min:s or h:min:s, null when empty or not valid.
 */
export function parseDuration(text: string | null | undefined): number | null {
    if (!text?.trim() || !DURATION_PATTERN.test(text)) return null;

    const seconds = text.trim().split(":").map(Number).reduce((total, part) => total * 60 + part, 0);
    return seconds > 0 ? seconds : null;
}

/**
 * Duration as min:s (or h:min:s from an hour on), e.g. 90 -> "1:30".
 */
export function formatDuration(seconds: number | null | undefined): string {
    if (!seconds) return "";

    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const rest = String(seconds % 60).padStart(2, "0");

    return hours ? `${hours}:${String(minutes).padStart(2, "0")}:${rest}` : `${minutes}:${rest}`;
}

/**
 * Distance as metres below a kilometre, otherwise kilometres: "800 m", "2 km", "5,25 km".
 */
export function formatDistance(meters: number | null | undefined): string {
    if (!meters) return "";

    return meters < 1000
        ? `${meters} m`
        : `${(meters / 1000).toLocaleString("hr-HR", { maximumFractionDigits: 2 })} km`;
}

/**
 * Pace of a set from its distance and duration: "5:30 /km", "1:52 /500 m" or "24,5 km/h".
 */
export function formatPace(paceType: PaceType | null | undefined, meters: number | null | undefined,
                           seconds: number | null | undefined): string {
    if (!meters || !seconds) return "";

    return formatSpeed(paceType, meters * 60 / seconds);
}

/**
 * Pace from a speed in metres per minute, as the fastest pace record is kept.
 */
export function formatSpeed(paceType: PaceType | null | undefined, metersPerMinute: number): string {
    if (!metersPerMinute) return "";

    if (paceType === "Kmh")
        return `${(metersPerMinute * 60 / 1000).toLocaleString("hr-HR", { maximumFractionDigits: 1 })} km/h`;

    const per = paceType === "Per500m" ? 500 : 1000;
    const seconds = Math.round(per / metersPerMinute * 60);

    return `${formatDuration(seconds)} /${paceType === "Per500m" ? "500 m" : "km"}`;
}

/**
 * One set as shown in lists: "10 × 80 kg", "10 × 80 kg · 0:45" with a duration,
 * "1:30" / "1:30 · 10 kg" for a set held for a time, or "2 km · 7:30 · 1:52 /500 m" for a set
 * over a distance.
 */
export function describeSet(set: TrainingExerciseSet, paceType?: PaceType | null): string {
    const weight = set.weight != null ? `${set.weight} kg` : "";

    if (set.distanceMeters) {
        return [formatDistance(set.distanceMeters), formatDuration(set.durationSeconds),
            formatPace(paceType, set.distanceMeters, set.durationSeconds), set.reps ?? "", weight]
            .filter(Boolean)
            .join(" · ");
    }

    const duration = set.durationSeconds ? formatDuration(set.durationSeconds) : "";

    if (!set.reps && duration) {
        return duration + (weight ? ` · ${weight}` : "");
    }

    return (set.reps || "-") + (weight ? ` × ${weight}` : "") + (duration ? ` · ${duration}` : "");
}

// A training the staff saves takes one credit of a client with individual trainings (docs/TRAININGS_API.md):
// at most one a day, nothing on the day of an approved appointment, never below zero.
export type TrainingCreditOutcome = "Taken" | "AppointmentCharged" | "AlreadyTakenToday" | "NoCredits" | "NotUsed";

export interface TrainingCredit {
    outcome: TrainingCreditOutcome;
    // Credits after it, null when the client doesn't use credits.
    creditsLeft?: number | null;
}

// The message shown after saving, or null when there is nothing to say (no credits used, or an older API).
export function trainingCreditMessage(credit?: TrainingCredit | null):
    { severity: "info" | "warn"; key: string; count: number | null } | null {
    switch (credit?.outcome) {
        case "Taken": return { severity: "info", key: "trainings.credit.taken", count: credit.creditsLeft ?? 0 };
        case "AppointmentCharged": return { severity: "info", key: "trainings.credit.appointmentCharged", count: null };
        case "AlreadyTakenToday": return { severity: "info", key: "trainings.credit.alreadyTakenToday", count: null };
        case "NoCredits": return { severity: "warn", key: "trainings.credit.noCredits", count: null };
        default: return null;
    }
}
