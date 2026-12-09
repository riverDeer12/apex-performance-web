import { Training } from "../../models/training";
import {
  MuscleGroup,
  WorkoutPoint,
  maxWeightPerWorkout,
  muscleGroupOf,
  muscleGroupOfWorkout,
  parseReps,
  percentChange,
  setsPerMuscleGroup,
  startOfWeek,
  strengthIndex,
  toWorkoutPoints,
  workoutsPerWeek,
} from "./training-progress";

type SetInput = { reps?: string | null; weight?: number | null; isDropSet?: boolean };

const training = (
  date: string,
  options: { clientId?: string; isCompleted?: boolean; exercises?: { workoutId: string; sets: SetInput[] }[] } = {},
): Training =>
  ({
    id: date,
    name: "Trening",
    date,
    isCompleted: options.isCompleted ?? true,
    client: { id: options.clientId ?? "client-1" },
    exercises: (options.exercises ?? []).map((exercise, index) => ({
      id: `${date}-${index}`,
      workoutId: exercise.workoutId,
      order: index,
      sets: exercise.sets.map((set, order) => ({ id: `${index}-${order}`, order, ...set })),
    })),
  }) as unknown as Training;

const point = (date: string, exercises: { workoutId: string; sets: { reps: number | null; weight: number | null; isDropSet?: boolean }[] }[]): WorkoutPoint => ({
  date: new Date(date),
  totalReps: 0,
  avgRepsPerSet: null,
  exercises: exercises.map((x) => ({ workoutId: x.workoutId, sets: x.sets.map((s) => ({ isDropSet: false, ...s })) })),
});

describe("training progress", () => {
  describe("parseReps", () => {
    it("reads a whole number of repetitions", () => {
      expect(parseReps("10")).toBe(10);
      expect(parseReps(" 12 ")).toBe(12);
    });

    it("uses the middle of a range", () => {
      expect(parseReps("8-12")).toBe(10);
      expect(parseReps("8 - 11")).toBe(9.5);
    });

    it("accepts a decimal comma or point", () => {
      expect(parseReps("7,5")).toBe(7.5);
      expect(parseReps("7.5")).toBe(7.5);
    });

    it("does not count time, text or empty values as repetitions", () => {
      expect(parseReps("30 s")).toBeNull();
      expect(parseReps("max")).toBeNull();
      expect(parseReps("")).toBeNull();
      expect(parseReps(null)).toBeNull();
      expect(parseReps(undefined)).toBeNull();
    });
  });

  describe("toWorkoutPoints", () => {
    const from = new Date("2026-01-01T00:00:00");

    it("keeps only completed trainings of the client from the given date, oldest first", () => {
      const points = toWorkoutPoints(
        [
          training("2026-03-01T10:00:00"),
          training("2026-02-01T10:00:00"),
          training("2026-02-15T10:00:00", { isCompleted: false }),
          training("2026-02-20T10:00:00", { clientId: "client-2" }),
          training("2025-12-31T10:00:00"),
        ],
        "client-1",
        from,
      );

      expect(points.map((x) => x.date.getMonth())).toEqual([1, 2]);
    });

    it("sums repetitions and averages them over sets that have a number of repetitions", () => {
      const [result] = toWorkoutPoints(
        [
          training("2026-02-01T10:00:00", {
            exercises: [
              { workoutId: "squat", sets: [{ reps: "10", weight: 60 }, { reps: "8-12", weight: 70 }] },
              { workoutId: "plank", sets: [{ reps: "30 s" }] },
            ],
          }),
        ],
        "client-1",
        from,
      );

      expect(result.totalReps).toBe(20);
      expect(result.avgRepsPerSet).toBe(10);
      expect(result.exercises[0].sets[1]).toEqual({ reps: 10, weight: 70, isDropSet: false });
      expect(result.exercises[1].sets[0]).toEqual({ reps: null, weight: null, isDropSet: false });
    });

    it("has no average without any counted repetitions", () => {
      const [result] = toWorkoutPoints(
        [training("2026-02-01T10:00:00", { exercises: [{ workoutId: "plank", sets: [{ reps: "45 s" }] }] })],
        "client-1",
        from,
      );

      expect(result.totalReps).toBe(0);
      expect(result.avgRepsPerSet).toBeNull();
    });

    it("never marks the first set of an exercise as a drop set", () => {
      const [result] = toWorkoutPoints(
        [
          training("2026-02-01T10:00:00", {
            exercises: [
              { workoutId: "curl", sets: [{ reps: "10", weight: 12, isDropSet: true }, { reps: "8", weight: 8, isDropSet: true }] },
            ],
          }),
        ],
        "client-1",
        from,
      );

      expect(result.exercises[0].sets.map((x) => x.isDropSet)).toEqual([false, true]);
    });
  });

  describe("strengthIndex", () => {
    it("compares each exercise to its first time in the period (= 100)", () => {
      const result = strengthIndex([
        point("2026-02-01", [{ workoutId: "squat", sets: [{ reps: null, weight: 100 }] }]),
        point("2026-02-08", [{ workoutId: "squat", sets: [{ reps: null, weight: 110 }] }]),
      ]);

      expect(result[0].value).toBe(100);
      expect(result[1].value).toBeCloseTo(110, 6);
    });

    it("uses the best Epley estimate of the sets", () => {
      // 100 kg x 10 = 133.3, 120 kg x 1 = 124: the first is the best set.
      const result = strengthIndex([
        point("2026-02-01", [{ workoutId: "bench", sets: [{ reps: 1, weight: 120 }] }]),
        point("2026-02-08", [{ workoutId: "bench", sets: [{ reps: 10, weight: 100 }, { reps: 1, weight: 120 }] }]),
      ]);

      expect(result[1].value).toBeCloseTo((100 * (1 + 10 / 30)) / (120 * (1 + 1 / 30)) * 100, 6);
    });

    it("averages exercises of one workout and skips workouts without weights", () => {
      const result = strengthIndex([
        point("2026-02-01", [
          { workoutId: "squat", sets: [{ reps: null, weight: 100 }] },
          { workoutId: "row", sets: [{ reps: null, weight: 50 }] },
        ]),
        point("2026-02-05", [{ workoutId: "plank", sets: [{ reps: null, weight: null }] }]),
        point("2026-02-08", [
          { workoutId: "squat", sets: [{ reps: null, weight: 120 }] },
          { workoutId: "row", sets: [{ reps: null, weight: 50 }] },
        ]),
      ]);

      expect(result.length).toBe(2);
      expect(result[1].value).toBeCloseTo(110, 6);
    });
  });

  describe("maxWeightPerWorkout", () => {
    it("returns the heaviest weight of the exercise per workout, without workouts where it was not done", () => {
      const result = maxWeightPerWorkout(
        [
          point("2026-02-01", [{ workoutId: "squat", sets: [{ reps: 5, weight: 80 }, { reps: 3, weight: 90 }] }]),
          point("2026-02-03", [{ workoutId: "row", sets: [{ reps: 5, weight: 40 }] }]),
          point("2026-02-05", [{ workoutId: "squat", sets: [{ reps: 5, weight: 0 }] }]),
          point("2026-02-08", [{ workoutId: "squat", sets: [{ reps: 5, weight: 95 }] }]),
        ],
        "squat",
      );

      expect(result.map((x) => x.value)).toEqual([90, 95]);
    });
  });

  describe("startOfWeek and workoutsPerWeek", () => {
    it("returns Monday midnight of the week", () => {
      // 2026-12-09 is a Wednesday, 2026-12-13 a Sunday.
      expect(startOfWeek(new Date(2026, 11, 9, 18, 30))).toEqual(new Date(2026, 11, 7));
      expect(startOfWeek(new Date(2026, 11, 13, 23, 59))).toEqual(new Date(2026, 11, 7));
      expect(startOfWeek(new Date(2026, 11, 7, 0, 0))).toEqual(new Date(2026, 11, 7));
    });

    it("counts workouts in every week of the period, including empty weeks", () => {
      const points = [new Date(2026, 11, 1), new Date(2026, 11, 3), new Date(2026, 11, 17)].map(
        (date) => ({ date, totalReps: 0, avgRepsPerSet: null, exercises: [] }) as WorkoutPoint,
      );

      const result = workoutsPerWeek(points, new Date(2026, 11, 2), new Date(2026, 11, 20));

      expect(result.map((x) => x.date)).toEqual([new Date(2026, 10, 30), new Date(2026, 11, 7), new Date(2026, 11, 14)]);
      expect(result.map((x) => x.value)).toEqual([2, 0, 1]);
    });
  });

  describe("muscle groups", () => {
    it("takes the group of the first known primary muscle", () => {
      expect(muscleGroupOfWorkout(["unknown", "lats", "biceps"], [])).toBe("back");
    });

    it("falls back to workout type names in any language and case", () => {
      expect(muscleGroupOfWorkout([], ["  Noge "])).toBe("legs");
      expect(muscleGroupOfWorkout(null, ["Middle Back"])).toBe("back");
      expect(muscleGroupOf(["trbušnjaci"])).toBe("core");
    });

    it("uses the order of type names when a workout has more groups", () => {
      expect(muscleGroupOf(["triceps", "chest"])).toBe("arms");
      expect(muscleGroupOf(["chest", "triceps"])).toBe("chest");
    });

    it("has no group for unknown names", () => {
      expect(muscleGroupOf(["kardio"])).toBeNull();
      expect(muscleGroupOf([])).toBeNull();
    });

    it("counts sets per group without drop sets, unknown exercises as other", () => {
      const groups = new Map<string, MuscleGroup | null>([["squat", "legs"], ["mystery", null]]);
      const result = setsPerMuscleGroup(
        [
          point("2026-02-01", [
            { workoutId: "squat", sets: [{ reps: 5, weight: 80 }, { reps: 5, weight: 60, isDropSet: true }, { reps: 5, weight: 80 }] },
            { workoutId: "mystery", sets: [{ reps: 10, weight: null }] },
            { workoutId: "not-in-map", sets: [{ reps: 10, weight: null }] },
          ]),
        ],
        groups,
      );

      expect(result.groups.legs).toBe(2);
      expect(result.groups.other).toBe(2);
      expect(result.total).toBe(4);
    });
  });

  describe("percentChange", () => {
    it("compares the last value to the first", () => {
      expect(percentChange([100, 90, 120])).toBe(20);
      expect(percentChange([80, 60])).toBe(-25);
    });

    it("is not comparable with fewer than two values or a zero start", () => {
      expect(percentChange([])).toBeNull();
      expect(percentChange([5])).toBeNull();
      expect(percentChange([0, 10])).toBeNull();
    });
  });
});
