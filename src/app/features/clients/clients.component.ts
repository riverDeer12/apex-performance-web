import {Component, ElementRef, Input, ViewChild} from "@angular/core";
import {Button, ButtonDirective} from "primeng/button";
import {DialogService} from "primeng/dynamicdialog";
import {ConfirmationService, MessageService} from "primeng/api";
import {HelperService} from "../../shared/services/helper.service";
import {Table, TableModule} from "primeng/table";
import {DialogFormComponent} from "../../shared/components/dialog-form/dialog-form.component";
import {EntityType} from "../../enums/entity-type";
import {ActionType} from "../../enums/action-type";
import {DialogInfoComponent} from "../../shared/components/dialog-info/dialog-info.component";
import {ClientService} from "./services/client.service";
import {Client} from "./models/client";
import { CommonModule, DatePipe } from "@angular/common";
import {IconField} from "primeng/iconfield";
import {InputIcon} from "primeng/inputicon";
import {InputText} from "primeng/inputtext";
import {AuthenticationService} from "../authentication/services/authentication.service";
import {TranslationService} from "../../i18n/translation.service";
import {TranslatePipe} from "../../i18n/translate.pipe";
import {FormsModule} from "@angular/forms";
import {Select} from "primeng/select";
import {Tooltip} from "primeng/tooltip";
import {ClientPlans} from "../../constants/client-plans";
import {RulesService} from "../rules/services/rules.service";
import {RulesAcceptance} from "../rules/models/rules";
import {MonthlyReviewsManagerComponent} from "../monthly-reviews/components/monthly-reviews-manager/monthly-reviews-manager.component";
import { UserAvatarComponent } from "../../shared/components/user-avatar/user-avatar.component";

@Component({
    selector: "app-clients",
    imports: [
        UserAvatarComponent,
        CommonModule,
        Button,
        DatePipe,
        TableModule,
        IconField,
        InputIcon,
        InputText,
        ButtonDirective,
        TranslatePipe,
        FormsModule,
        Select,
        Tooltip,
    ],
    providers: [DialogService],
    templateUrl: "./clients.component.html",
    styleUrl: "./clients.component.scss",
})
export class ClientsComponent {
    userRole!: string;

    @Input() clients!: Client[];

    // Cooperation rules each client accepted, by client id.
    rulesAcceptances = new Map<string, RulesAcceptance>();

    @ViewChild(`filter`) filter!: ElementRef;

    // Plan shown in the table, all plans when empty.
    selectedPlan: string | null = null;

    get planOptions(): { label: string; value: string }[] {
        return ClientPlans.All.map(plan => ({
            label: this.translationService.t("clientPlans." + plan),
            value: plan,
        }));
    }

    constructor(
        private clientService: ClientService,
        private dialogService: DialogService,
        private messageService: MessageService,
        private helperService: HelperService,
        private authenticationService: AuthenticationService,
        private confirmationService: ConfirmationService,
        private translationService: TranslationService,
        private rulesService: RulesService,
    ) {
        this.userRole = this.authenticationService.getUserRole();
    }

    ngOnInit() {
        this.loadData();
        this.getDataStatus();

    }

    private loadData(): void {
        this.clientService.getClients().subscribe((response: Client[]) => {
            this.clients = response
                .filter((x: Client) => !x.isDeleted)
                .map((x: Client) => Object.assign(new Client(), x));
        });

        this.rulesService.getAcceptances().subscribe({
            next: (acceptances) => this.rulesAcceptances = new Map(acceptances.map(x => [x.clientId, x])),
            error: () => {},
        });
    }

    // Tooltip of the rules tag: who accepted and when.
    rulesTooltip(acceptance: RulesAcceptance): string {
        if (!acceptance.version || !acceptance.acceptedAt)
            return this.translationService.t("rules.notAcceptedByClient");

        const date = new Date(acceptance.acceptedAt).toLocaleString(this.translationService.locale(),
            {day: "numeric", month: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit"});
        let text = `${this.translationService.t("rules.version")} ${acceptance.version} · ${date}`;

        if (acceptance.guardianName)
            text += ` · ${this.translationService.t("rules.guardian")}: ${acceptance.guardianName}`;
        if (acceptance.independentTravelApproved)
            text += ` · ${this.translationService.t("rules.independentTravelShort")}`;

        return text;
    }

    onGlobalFilter(table: Table, event: Event) {
        table.filterGlobal((event.target as HTMLInputElement).value, "contains");
    }

    clear(table: Table) {
        table.clear();
        if (this.filter?.nativeElement) this.filter.nativeElement.value = "";
    }

    openCreateDialog() {
        const dialogRef = this.dialogService.open(DialogFormComponent, {
            header: this.translationService.t("clients.addNew"),
            data: {
                contentType: EntityType.Client,
                formType: ActionType.Create,
                dialogId: "createClientForm",
            },
        });

        dialogRef.onClose.subscribe((response: any) => {
            this.loadData();
        });
    }

    openInfoDialog(client: Client) {
        this.dialogService.open(DialogInfoComponent, {
            header: this.translationService.t("clients.detailsFor") + " " + client.fullName,
            data: {
                contentType: EntityType.Client,
                data: client,
            },
        });
    }

    openUpdateDialog(client: Client) {
        const dialogRef = this.dialogService.open(DialogFormComponent, {
            header: this.translationService.t("clients.updateDataFor") + " " + client.fullName,
            data: {
                contentType: EntityType.Client,
                formType: ActionType.Update,
                dialogId: "updateClientForm",
                data: client,
            },
        });

        dialogRef.onClose.subscribe((response: any) => {
            this.loadData();
        });
    }

    openGoalDialog(client: Client) {
        this.dialogService.open(DialogFormComponent, {
            header: this.translationService.t("clientGoals.title") + ": " + client.fullName,
            data: {
                contentType: EntityType.ClientGoal,
                formType: ActionType.Update,
                dialogId: "updateClientGoalForm",
                data: client,
            },
        });
    }

    openMonthlyReviewsDialog(client: Client) {
        this.dialogService.open(MonthlyReviewsManagerComponent, {
            header: this.translationService.t("monthlyReviews.title") + ": " + client.fullName,
            modal: true,
            dismissableMask: true,
            closable: true,
            width: "60rem",
            breakpoints: { "960px": "95vw" },
            data: { client },
        });
    }

    resendCredentials(client: Client) {
        this.confirmationService.confirm({
            message: this.translationService.t("credentials.confirmResend") + " " + client.email,
            header: this.translationService.t("credentials.resend") + ": " + client.fullName,
            closable: true,
            closeOnEscape: true,
            icon: "pi pi-envelope",
            rejectButtonProps: {
                label: this.translationService.t("common.no"),
                severity: "secondary",
                outlined: true,
            },
            acceptButtonProps: {
                label: this.translationService.t("credentials.send"),
            },
            accept: () => {
                this.clientService.sendCredentials(client.id).subscribe({
                    next: () => this.messageService.add({
                        severity: "success",
                        summary: this.translationService.t("common.success"),
                        detail: this.translationService.t("credentials.sentDetail"),
                    }),
                    error: () => this.messageService.add({
                        severity: "error",
                        summary: this.translationService.t("common.error"),
                        detail: this.translationService.t("credentials.sendErrorDetail"),
                    }),
                });
            },
        });
    }

    confirmDelete(client: Client) {
        this.confirmationService.confirm({
            message: this.translationService.t("clients.confirmDeactivate"),
            header: this.translationService.t("common.confirmDeletionHeader") + " " + client.id,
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
                this.clientService.deleteClient(client.id).subscribe(
                    (response) => {
                        this.messageService.add({
                            severity: "success",
                            summary: this.translationService.t("common.success"),
                            detail: this.translationService.t("clients.deactivatedDetail"),
                        });

                        this.loadData();
                    },
                    (error) => {
                        this.messageService.add({
                            severity: "error",
                            summary: this.translationService.t("common.error"),
                            detail: this.translationService.t("clients.deactivateErrorDetail"),
                        });
                    },
                );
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
