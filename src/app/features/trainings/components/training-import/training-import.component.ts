import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Button } from "primeng/button";
import { Message } from "primeng/message";
import { MessageService } from "primeng/api";
import { TranslatePipe } from "../../../../i18n/translate.pipe";
import { TranslationService } from "../../../../i18n/translation.service";
import { getErrorMessage } from "../../../../constants/error-codes";
import { TrainingService } from "../../services/training.service";
import {
    TRAINING_IMPORT_MAX_BYTES,
    TRAINING_IMPORT_TEMPLATE_NAME,
    TrainingImportResult,
    trainingImportFileKind,
    trainingImportMessage,
} from "../../models/training-import";

// Import of a coach's own trainings (logged in as a client) from an Excel
// or CSV file, with the Excel template; the same rules as in the apps.
@Component({
    selector: "app-training-import",
    standalone: true,
    imports: [CommonModule, Button, Message, TranslatePipe],
    templateUrl: "./training-import.component.html",
})
export class TrainingImportComponent {
    isImporting = false;
    isDownloading = false;
    result: TrainingImportResult | null = null;
    error: string | null = null;
    showsNumbersHelp = false;

    constructor(
        private trainingService: TrainingService,
        private messageService: MessageService,
        private translationService: TranslationService,
    ) {}

    count(key: string, value: number): string {
        return this.translationService.t(key).replace("{count}", String(value));
    }

    row(value: number): string {
        return this.translationService.t("trainings.importRow").replace("{row}", String(value));
    }

    onFileSelected(event: Event): void {
        const input = event.target as HTMLInputElement;
        const file = input.files?.[0];
        // The same file can be picked again after fixing it.
        input.value = "";
        if (!file) {
            return;
        }

        this.error = null;
        this.showsNumbersHelp = false;
        const kind = trainingImportFileKind(file.name);
        if (kind === "numbers") {
            this.showsNumbersHelp = true;
            return;
        }
        if (!kind) {
            this.error = this.translationService.t("trainings.importUnsupported");
            return;
        }
        if (file.size > TRAINING_IMPORT_MAX_BYTES) {
            this.error = this.translationService.t("trainings.importTooLarge");
            return;
        }

        this.isImporting = true;
        this.result = null;
        this.trainingService.importTrainings(file).subscribe({
            next: (result) => {
                this.isImporting = false;
                this.result = result;
            },
            error: (error) => {
                this.isImporting = false;
                this.error = trainingImportMessage(getErrorMessage(error));
            },
        });
    }

    downloadTemplate(): void {
        this.isDownloading = true;
        this.trainingService.downloadImportTemplate().subscribe({
            next: (blob) => {
                this.isDownloading = false;
                const url = URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = url;
                link.download = TRAINING_IMPORT_TEMPLATE_NAME;
                link.click();
                URL.revokeObjectURL(url);
            },
            error: (error) => {
                this.isDownloading = false;
                this.messageService.add({
                    severity: "error",
                    summary: this.translationService.t("trainings.importErrorSummary"),
                    detail: getErrorMessage(error),
                });
            },
        });
    }
}
