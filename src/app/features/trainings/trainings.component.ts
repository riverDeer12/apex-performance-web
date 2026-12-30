import { Tooltip } from "primeng/tooltip";
import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { TableModule } from "primeng/table";
import { Button } from "primeng/button";
import { Tag } from "primeng/tag";
import { Select } from "primeng/select";
import { DialogService } from "primeng/dynamicdialog";
import { ConfirmationService, MessageService, ToastMessageOptions } from "primeng/api";
import { AuthenticationService } from "../authentication/services/authentication.service";
import { Roles } from "../../constants/roles";
import { HelperService } from "../../shared/services/helper.service";
import { DialogFormComponent } from "../../shared/components/dialog-form/dialog-form.component";
import { EntityType } from "../../enums/entity-type";
import { ActionType } from "../../enums/action-type";
import { getErrorMessage } from "../../constants/error-codes";
import { TranslationService } from "../../i18n/translation.service";
import { TranslatePipe } from "../../i18n/translate.pipe";
import { durationLabel, MAX_TRAINING_HOURS, runningMinutes, savedByStaff, Training, TrainingState, trainingState } from "./models/training";
import { Toast } from "primeng/toast";
import { Observable, concat, toArray } from "rxjs";
import { TrainingService } from "./services/training.service";
import { TrainingDetailsComponent } from "./components/training-details/training-details.component";
import { UserAvatarComponent } from "../../shared/components/user-avatar/user-avatar.component";
import { SelectButton } from "primeng/selectbutton";
import { ProfileService } from "../profile/services/profile.service";
import { TrainingImportComponent } from "./components/training-import/training-import.component";
import { TrainingsCalendarComponent } from "./components/trainings-calendar/trainings-calendar.component";
import { dayKey } from "./components/trainings-calendar/month-calendar";

type TrainingsView = "calendar" | "table";

@Component({
    selector: "app-trainings",
    standalone: true,
    imports: [UserAvatarComponent, CommonModule, FormsModule, TableModule, Button, Tag, Select, Toast, SelectButton, Tooltip, TranslatePipe, TrainingsCalendarComponent],
    providers: [DialogService],
    templateUrl: "./trainings.component.html",
})
export class TrainingsComponent implements OnInit {
    trainings!: Training[];

    // Coaches and administrators manage trainings, clients only view them.
    canManageTrainings: boolean;

    isClient: boolean;

    selectedState: TrainingState | null = null;

    // Training whose state is being changed, its button waits for the answer.
    changingId: string | null = null;

    // Chosen by the coach in their client profile; until then the calendar.
    chosenView: TrainingsView | null = null;

    selectedDay = new Date();

    constructor(
        private trainingService: TrainingService,
        private dialogService: DialogService,
        private messageService: MessageService,
        private confirmationService: ConfirmationService,
        private helperService: HelperService,
        private translationService: TranslationService,
        private profileService: ProfileService,
        authenticationService: AuthenticationService,
    ) {
        const role = authenticationService.getUserRole();
        this.canManageTrainings = role === Roles.Administrator || role === Roles.Coach;
        this.isClient = role === Roles.Client;
    }

    // A coach logged in to their own client profile also gets their planned
    // trainings from the API, a month calendar and the import.
    get isCoachInClientProfile(): boolean {
        return this.isClient && !!this.profileService.profile()?.isCoachInClientProfile;
    }

    get view(): TrainingsView {
        return this.isCoachInClientProfile ? (this.chosenView ?? "calendar") : "table";
    }

    set view(value: TrainingsView) {
        this.chosenView = value;
    }

    // Same array while the language stays: a new one on every change detection
    // makes the select button re-render endlessly.
    private viewOptionsCache: { language: string; options: { label: string; value: TrainingsView; icon: string }[] } | null = null;

    get viewOptions(): { label: string; value: TrainingsView; icon: string }[] {
        const language = this.translationService.language();
        if (this.viewOptionsCache?.language !== language) {
            this.viewOptionsCache = {
                language,
                options: [
                    { label: this.translationService.t("trainings.viewCalendar"), value: "calendar", icon: "pi pi-calendar" },
                    { label: this.translationService.t("trainings.viewTable"), value: "table", icon: "pi pi-list" },
                ],
            };
        }
        return this.viewOptionsCache.options;
    }

    // Trainings of the day chosen in the calendar, by time; recomputed when the
    // day or the trainings change.
    dayTrainings: Training[] = [];

    selectDay(day: Date): void {
        this.selectedDay = day;
        this.refreshDayTrainings();
    }

    private refreshDayTrainings(): void {
        const key = dayKey(this.selectedDay);
        this.dayTrainings = (this.trainings ?? [])
            .filter((x) => dayKey(new Date(x.date)) === key)
            .sort((a, b) => a.date.localeCompare(b.date));
    }

    statusKey(training: Training): string {
        return "trainings." + trainingState(training);
    }

    statusSeverity(training: Training): "success" | "info" | "warn" {
        switch (trainingState(training)) {
            case "completed": return "success";
            case "inProgress": return "info";
            default: return "warn";
        }
    }

    readonly savedByStaff = savedByStaff;

    // "In progress · 23 min" while it runs, otherwise only the state.
    statusLabel(training: Training): string {
        const label = this.translationService.t(this.statusKey(training));
        const minutes = runningMinutes(training);
        return minutes === null ? label : `${label} · ${durationLabel(minutes)}`;
    }

    openImportDialog(): void {
        const dialogRef = this.dialogService.open(TrainingImportComponent, {
            header: this.translationService.t("trainings.import"),
            modal: true,
            dismissableMask: true,
            closable: true,
            width: "40rem",
            breakpoints: { "640px": "95vw" },
        });
        dialogRef.onClose.subscribe(() => this.loadData());
    }

    get stateOptions(): { label: string; value: TrainingState }[] {
        return (["planned", "inProgress", "completed"] as TrainingState[])
            .map((value) => ({ label: this.translationService.t("trainings." + value), value }));
    }

    ngOnInit(): void {
        this.loadData();
        this.helperService.getDataStatus().subscribe(() => this.loadData());
    }

    openCreateDialog(): void {
        this.openFormDialog(ActionType.Create, "trainings.addNew", null);
    }

    openUpdateDialog(training: Training): void {
        this.openFormDialog(ActionType.Update, "trainings.edit", training);
    }

    // New training with the same client, exercises and sets, planned for today.
    openCopyDialog(training: Training): void {
        this.openFormDialog(ActionType.Create, "trainings.copy", training);
    }

    openSaveAsTemplateDialog(training: Training): void {
        this.dialogService.open(DialogFormComponent, {
            header: this.translationService.t("trainingTemplates.saveAsTemplate"),
            data: {
                contentType: EntityType.TrainingTemplate,
                formType: ActionType.Create,
                dialogId: "createTrainingTemplateForm",
                data: training,
            },
        });
    }

    openDetailsDialog(training: Training): void {
        this.dialogService.open(TrainingDetailsComponent, {
            header: training.name,
            modal: true,
            dismissableMask: true,
            closable: true,
            width: "60rem",
            breakpoints: { "960px": "95vw" },
            data: { training },
        });
    }

    // Planned → completed: one click, with "Undo" for a few seconds.
    markCompleted(training: Training): void {
        this.change(training, this.trainingService.changeCompletion(training.id, true), "trainings.markedCompleted",
            () => this.trainingService.changeCompletion(training.id, false));
    }

    // In progress → completed: confirmed, it ends the training now. Only this training,
    // the others of its session keep running.
    endTraining(training: Training): void {
        const startedAt = training.startedAt!;
        const tooLong = Date.now() - new Date(startedAt).getTime() > MAX_TRAINING_HOURS * 3600_000;
        const start = new Date(startedAt).toLocaleTimeString(this.translationService.locale(), { hour: "2-digit", minute: "2-digit" });
        const lines = [
            this.translationService.t(tooLong ? "trainings.endTooLongMessage" : "trainings.endConfirmMessage")
                .replace("{client}", training.client.fullName).replace("{start}", start),
        ];
        if (training.sessionId) lines.push(this.translationService.t("trainings.endOnlyThisOne"));

        this.confirm("trainings.endConfirmHeader", lines.join(" "), "trainings.endConfirmAccept", false, () => {
            // Without an end time when the start is too long ago, the API would refuse it.
            const request = tooLong
                ? this.trainingService.changeCompletion(training.id, true)
                : this.trainingService.changeTimes(training.id, startedAt, new Date().toISOString());
            this.change(training, request, "trainings.ended", () => concat(
                ...(tooLong ? [] : [this.trainingService.changeTimes(training.id, startedAt, null)]),
                this.trainingService.changeCompletion(training.id, false)).pipe(toArray()));
        });
    }

    // Completed → planned. With times or a heart rate it is confirmed, they are deleted and
    // can't be brought back (changed times delete the heart rate), so there is no "Undo".
    markPlanned(training: Training): void {
        if (!training.startedAt && !training.heartRate) {
            this.change(training, this.trainingService.changeCompletion(training.id, false), "trainings.markedPlanned",
                () => this.trainingService.changeCompletion(training.id, true));
            return;
        }

        this.confirm("trainings.reopenConfirmHeader", this.translationService.t("trainings.reopenConfirmMessage"),
            "trainings.reopenConfirmAccept", true, () => {
                const request = concat(
                    this.trainingService.changeTimes(training.id, null, null),
                    this.trainingService.changeCompletion(training.id, false)).pipe(toArray());
                this.change(training, request, "trainings.markedPlanned", null);
            });
    }

    undo(message: ToastMessageOptions): void {
        this.messageService.clear("trainingUndo");
        const undo = message.data?.undo as (() => Observable<unknown>) | undefined;
        undo?.().subscribe({
            next: () => this.loadData(),
            error: (error) => this.showError(error),
        });
    }

    private change(training: Training, request: Observable<unknown>, doneKey: string,
                   undo: (() => Observable<unknown>) | null): void {
        this.changingId = training.id;
        request.subscribe({
            next: () => {
                this.changingId = null;
                this.loadData();
                const detail = this.translationService.t(doneKey).replace("{name}", training.name)
                    .replace("{client}", training.client?.fullName ?? "");
                this.messageService.clear("trainingUndo");
                if (undo) {
                    this.messageService.add({ key: "trainingUndo", severity: "success", detail, life: 8000, data: { undo } });
                } else {
                    this.messageService.add({ severity: "success", summary: this.translationService.t("common.success"), detail });
                }
            },
            error: (error) => {
                this.changingId = null;
                this.loadData();
                this.showError(error);
            },
        });
    }

    private confirm(headerKey: string, message: string, acceptKey: string, danger: boolean, accept: () => void): void {
        this.confirmationService.confirm({
            header: this.translationService.t(headerKey),
            message,
            icon: "pi pi-exclamation-triangle",
            closable: true,
            closeOnEscape: true,
            defaultFocus: "reject",
            rejectButtonProps: { label: this.translationService.t("trainings.confirmReject"), severity: "secondary", outlined: true },
            acceptButtonProps: { label: this.translationService.t(acceptKey), severity: danger ? "danger" : undefined },
            accept,
        });
    }

    private showError(error: unknown): void {
        this.messageService.add({
            severity: "error",
            summary: this.translationService.t("trainings.saveErrorSummary"),
            detail: getErrorMessage(error),
        });
    }

    confirmDelete(training: Training): void {
        this.confirmationService.confirm({
            message: this.translationService.t("trainings.deleteConfirm"),
            header: this.translationService.t("common.confirmDeletionHeader") + " " + training.name,
            closable: true,
            closeOnEscape: true,
            icon: "pi pi-exclamation-triangle",
            rejectButtonProps: {
                label: this.translationService.t("common.no"),
                severity: "secondary",
                outlined: true,
            },
            acceptButtonProps: {
                label: this.translationService.t("common.yes"),
            },
            accept: () => {
                this.trainingService.deleteTraining(training.id).subscribe({
                    next: (deleted) => {
                        this.messageService.add({
                            severity: "success",
                            summary: this.translationService.t("common.success"),
                            detail: this.translationService.t("trainings.deletedDetail")
                                + (deleted?.creditReturned ? " " + this.translationService.t("trainings.credit.returned") : ""),
                        });
                        this.loadData();
                    },
                    error: (error) => {
                        this.messageService.add({
                            severity: "error",
                            summary: this.translationService.t("trainings.saveErrorSummary"),
                            detail: getErrorMessage(error),
                        });
                    },
                });
            },
        });
    }

    private openFormDialog(formType: ActionType, headerKey: string, training: Training | null): void {
        const dialogRef = this.dialogService.open(DialogFormComponent, {
            header: this.translationService.t(headerKey),
            data: {
                contentType: EntityType.Training,
                formType,
                dialogId: formType === ActionType.Create ? "createTrainingForm" : "updateTrainingForm",
                data: training,
            },
        });

        dialogRef.onClose.subscribe(() => this.loadData());
    }

    private loadData(): void {
        this.trainingService.getTrainings().subscribe((response: Training[]) => {
            this.trainings = response.map(x => {
                const training = Object.assign(new Training(), x);
                training.state = trainingState(training);
                return training;
            });
            this.refreshDayTrainings();
        });
    }
}
