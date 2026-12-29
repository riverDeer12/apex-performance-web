import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { environment } from "../../../../environments/environment";
import { Training, TrainingRequest } from "../models/training";
import { TrainingImportResult } from "../models/training-import";

@Injectable({
    providedIn: "root",
})
export class TrainingService {
    constructor(private http: HttpClient) {}

    getTrainings = () =>
        this.http.get<Training[]>(environment.apiUrl + "/trainings");

    createTraining = (request: TrainingRequest) =>
        this.http.post<Training>(environment.apiUrl + "/trainings", request);

    updateTraining = (trainingId: string, request: TrainingRequest) =>
        this.http.put<Training>(environment.apiUrl + "/trainings/" + trainingId, request);

    changeCompletion = (trainingId: string, isCompleted: boolean) =>
        this.http.put<{ id: string; isCompleted: boolean; completedAt: string | null }>(
            environment.apiUrl + "/trainings/" + trainingId + "/completion", { isCompleted });

    // When the training really started and ended; ending also marks it as completed.
    changeTimes = (trainingId: string, startedAt: string | null, endedAt: string | null) =>
        this.http.put<{ id: string; startedAt: string | null; endedAt: string | null; isCompleted: boolean; completedAt: string | null }>(
            environment.apiUrl + "/trainings/" + trainingId + "/times", { startedAt, endedAt });

    // creditReturned: the credit the training took was given back to the client (since 29.12.2026).
    deleteTraining = (trainingId: string) =>
        this.http.delete<{ id: string; creditReturned?: boolean }>(environment.apiUrl + "/trainings/" + trainingId);

    // A coach's own trainings (logged in as a client) from an Excel or CSV file.
    importTrainings(file: File) {
        const formData = new FormData();
        formData.append("file", file, file.name);
        return this.http.post<TrainingImportResult>(environment.apiUrl + "/trainings/import", formData);
    }

    downloadImportTemplate = () =>
        this.http.get(environment.apiUrl + "/trainings/import/template", { responseType: "blob" });
}
