// Answer of POST trainings/import: how many trainings were created and
// skipped, with the row and reason of every problem.
export interface TrainingImportIssue {
    rowNumber: number;
    training: string;
    exercise: string;
    reason: string;
}

export interface TrainingImportResult {
    createdTrainingsCount: number;
    skippedTrainingsCount: number;
    issues: TrainingImportIssue[];
}

export type TrainingImportFileKind = "xlsx" | "csv" | "numbers";

// Same limit as the API.
export const TRAINING_IMPORT_MAX_BYTES = 5 * 1024 * 1024;

export const TRAINING_IMPORT_TEMPLATE_NAME = "Apex_predlozak_treninzi.xlsx";

// Excel and CSV are imported; Numbers files are recognised to say how to export them.
export function trainingImportFileKind(fileName: string): TrainingImportFileKind | null {
    const extension = fileName.includes(".") ? fileName.split(".").pop()!.toLowerCase() : "";
    switch (extension) {
        case "xlsx":
            return "xlsx";
        case "csv":
            return "csv";
        case "numbers":
            return "numbers";
        default:
            return null;
    }
}

// The API's file errors come as "1001 Nedostaju stupci: ...", shown without the code.
export function trainingImportMessage(text: string): string {
    return text.replace(/^\d+\s+/, "");
}
