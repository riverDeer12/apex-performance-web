import {Component, effect, ElementRef, OnInit, ViewChild} from "@angular/core";
import {CommonModule} from "@angular/common";
import {Button, ButtonDirective} from "primeng/button";
import {IconField} from "primeng/iconfield";
import {InputIcon} from "primeng/inputicon";
import {InputText} from "primeng/inputtext";
import {Table, TableModule} from "primeng/table";
import {Tag} from "primeng/tag";
import {DialogService} from "primeng/dynamicdialog";
import {ConfirmationService, MessageService} from "primeng/api";
import {HelperService} from "../../shared/services/helper.service";
import {DialogFormComponent} from "../../shared/components/dialog-form/dialog-form.component";
import {EntityType} from "../../enums/entity-type";
import {ActionType} from "../../enums/action-type";
import {TranslationService} from "../../i18n/translation.service";
import {TranslatePipe} from "../../i18n/translate.pipe";
import {errorCodeMessage, getErrorMessage} from "../../constants/error-codes";
import {Workout} from "./models/workout";
import {getTranslation} from "./models/localized-property";
import {WorkoutService} from "./services/workout.service";
import {ImportWorkoutsResponse} from "./models/import-workouts-response";
import {AuthenticationService} from "../authentication/services/authentication.service";
import {Roles} from "../../constants/roles";

@Component({
    selector: "app-workouts",
    imports: [
        CommonModule,
        Button,
        ButtonDirective,
        IconField,
        InputIcon,
        InputText,
        TableModule,
        Tag,
        TranslatePipe,
    ],
    providers: [DialogService],
    templateUrl: "./workouts.component.html",
    styleUrl: "./workouts.component.scss",
})
export class WorkoutsComponent implements OnInit {
    workouts!: Workout[];

    // Rows of the table: all workouts, or only the favorites.
    displayedWorkouts: Workout[] = [];

    onlyFavorites = false;

    @ViewChild(`filter`) filter!: ElementRef;

    @ViewChild(`importFileInput`) importFileInput!: ElementRef<HTMLInputElement>;

    importing = false;

    readonly importTemplateUrl = "assets/templates/workouts-import-template.xlsx";

    /**
     * Administrators and coaches can create, import,
     * edit and delete workouts, clients can only view them.
     */
    readonly canManageWorkouts: boolean;

    constructor(
        private workoutService: WorkoutService,
        private dialogService: DialogService,
        private messageService: MessageService,
        private helperService: HelperService,
        private confirmationService: ConfirmationService,
        private translationService: TranslationService,
        private authenticationService: AuthenticationService,
    ) {
        this.canManageWorkouts =
            this.authenticationService.validateUserRole(Roles.Administrator) ||
            this.authenticationService.validateUserRole(Roles.Coach);

        // Re-translate table values
        // when user changes language.
        effect(() => {
            this.translationService.language();
            this.translateWorkouts();
        });
    }

    ngOnInit(): void {
        this.loadData();
        this.getDataStatus();
    }

    private loadData(): void {
        this.workoutService
            .getWorkouts()
            .subscribe((response: Workout[]) => {
                this.workouts = response.map((x: Workout) =>
                    Object.assign(new Workout(), x),
                );

                this.translateWorkouts();
            });
    }

    private translateWorkouts(): void {
        if (!this.workouts) return;

        const language = this.translationService.language();

        this.workouts.forEach((workout: Workout) => {
            workout.displayName = getTranslation(workout.name, language);
            workout.displayDescription = getTranslation(workout.description, language);
            workout.displayWorkoutTypeList = (workout.workoutTypes ?? [])
                .map(x => getTranslation(x.name, language));
            workout.displayWorkoutTypes = workout.displayWorkoutTypeList.join(", ");
            workout.displayMuscleList = (workout.muscles ?? []).map(x => this.translationService.t("muscles." + x));
            workout.displaySecondaryMuscleList = (workout.secondaryMuscles ?? [])
                .map(x => this.translationService.t("muscles." + x));
            // Searchable by muscle names too.
            workout.displayMuscles = [...workout.displayMuscleList, ...workout.displaySecondaryMuscleList].join(", ");
        });

        // New array reference so table re-renders.
        this.workouts = [...this.workouts];
        this.updateDisplayedWorkouts();
    }

    /** An API without favorites leaves isFavorite out: no stars, no filter. */
    get supportsFavorites(): boolean {
        return (this.workouts ?? []).some(x => typeof x.isFavorite === "boolean");
    }

    get favoritesCount(): number {
        return (this.workouts ?? []).filter(x => x.isFavorite).length;
    }

    toggleOnlyFavorites(): void {
        this.onlyFavorites = !this.onlyFavorites;
        this.updateDisplayedWorkouts();
    }

    /** Shows the star at once and puts it back when the API fails. */
    toggleFavorite(workout: Workout): void {
        const isFavorite = !workout.isFavorite;
        workout.isFavorite = isFavorite;
        this.updateDisplayedWorkouts();

        this.workoutService.setFavorite(workout.id, isFavorite).subscribe({
            error: (error) => {
                workout.isFavorite = !isFavorite;
                this.updateDisplayedWorkouts();

                this.messageService.add({
                    severity: "error",
                    summary: this.translationService.t("common.error"),
                    detail: getErrorMessage(error),
                });
            },
        });
    }

    private updateDisplayedWorkouts(): void {
        const workouts = this.workouts ?? [];
        this.displayedWorkouts = this.onlyFavorites ? workouts.filter(x => x.isFavorite) : [...workouts];
    }

    onGlobalFilter(table: Table, event: Event) {
        table.filterGlobal((event.target as HTMLInputElement).value, "contains");
    }

    clear(table: Table) {
        table.clear();
        this.filter.nativeElement.value = "";
    }

    openCreateDialog() {
        const dialogRef = this.dialogService.open(DialogFormComponent, {
            header: this.translationService.t("workouts.addNew"),
            data: {
                contentType: EntityType.Workout,
                formType: ActionType.Create,
                dialogId: "createWorkoutForm",
            },
        });

        dialogRef.onClose.subscribe(() => {
            this.loadData();
        });
    }

    openUpdateDialog(workout: Workout) {
        const dialogRef = this.dialogService.open(DialogFormComponent, {
            header: this.translationService.t("workouts.updateDataFor") + " " + workout.displayName,
            data: {
                contentType: EntityType.Workout,
                formType: ActionType.Update,
                dialogId: "updateWorkoutForm",
                data: workout,
            },
        });

        dialogRef.onClose.subscribe(() => {
            this.loadData();
        });
    }

    openImportFileDialog() {
        this.importFileInput.nativeElement.click();
    }

    onImportFileSelected(event: Event) {
        const input = event.target as HTMLInputElement;
        const file = input.files?.[0];

        // Reset input so the same file
        // can be selected again after fixing it.
        input.value = "";

        if (!file) return;

        if (!file.name.toLowerCase().endsWith(".xlsx")) {
            this.messageService.add({
                severity: "warn",
                summary: this.translationService.t("workouts.importErrorSummary"),
                detail: this.translationService.t("workouts.importInvalidFile"),
            });
            return;
        }

        this.importing = true;

        this.workoutService.importWorkouts(file).subscribe({
            next: (response: ImportWorkoutsResponse) => {
                this.messageService.add({
                    severity: "success",
                    summary: this.translationService.t("workouts.importSuccessSummary"),
                    detail: this.translationService.t("workouts.importSuccessDetail")
                        .replace("{count}", String(response.queuedWorkoutsCount)),
                    life: 10000,
                });

                this.importing = false;
            },
            error: (error) => {
                console.error("Error:", error);

                this.messageService.add({
                    severity: "error",
                    summary: this.translationService.t("workouts.importErrorSummary"),
                    detail: this.getImportErrorMessage(error),
                    sticky: true,
                });

                this.importing = false;
            },
        });
    }

    /**
     * Import can return several errors at once
     * (one per invalid row), prefixed with error code.
     */
    private getImportErrorMessage(error: any): string {
        const errors: string[] = error?.error?.errors?.generalErrors ?? [];

        if (errors.length === 0) return getErrorMessage(error);

        return errors
            .map(x => errorCodeMessage(x, this.translationService) ?? x.replace(/^\d{4}\s*/, ""))
            .join("\n");
    }

    confirmDelete(workout: Workout) {
        this.confirmationService.confirm({
            message: this.translationService.t("workouts.confirmDelete"),
            header: this.translationService.t("common.confirmDeletionHeader") + " " + workout.displayName,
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
                this.workoutService
                    .deleteWorkout(workout.id)
                    .subscribe({
                        next: () => {
                            this.messageService.add({
                                severity: "success",
                                summary: this.translationService.t("common.success"),
                                detail: this.translationService.t("workouts.deletedDetail"),
                            });

                            this.loadData();
                        },
                        error: () => {
                            this.messageService.add({
                                severity: "error",
                                summary: this.translationService.t("common.error"),
                                detail: this.translationService.t("workouts.deleteErrorDetail"),
                            });
                        },
                    });
            },
        });
    }

    private getDataStatus() {
        this.helperService.getDataStatus().subscribe((response: boolean) => {
            if (response) {
                this.loadData();
            }
        });
    }
}
