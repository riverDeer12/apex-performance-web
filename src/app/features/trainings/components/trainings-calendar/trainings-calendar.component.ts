import { Component, DoCheck, EventEmitter, Input, OnChanges, Output } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Button } from "primeng/button";
import { TranslatePipe } from "../../../../i18n/translate.pipe";
import { TranslationService } from "../../../../i18n/translation.service";
import { Training, trainingState } from "../../models/training";
import { dayKey, monthTitle, monthWeeks, weekdayNames } from "./month-calendar";

const NO_TRAININGS: Training[] = [];

// Month calendar of the trainings, Monday first, like the mobile apps:
// completed and started trainings in blue, planned ones in orange. A training in
// progress is only outlined, with a dot, so it doesn't look completed.
@Component({
    selector: "app-trainings-calendar",
    standalone: true,
    imports: [CommonModule, Button, TranslatePipe],
    templateUrl: "./trainings-calendar.component.html",
    styles: [`
        .day { min-height: 5.5rem; }
        .entry { font-size: 0.72rem; line-height: 1.1rem; border-radius: 4px; padding: 0 4px;
                 overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
        .entry.done { color: var(--p-primary-color); background: color-mix(in srgb, var(--p-primary-color) 16%, transparent); }
        .entry.planned { color: #c2650a; background: color-mix(in srgb, #ff9500 18%, transparent); }
        :host-context(.app-dark) .entry.planned { color: #ffb04d; }
        .entry.running { background: transparent; box-shadow: inset 0 0 0 1px var(--p-primary-color); }
        .entry.running::before { content: ""; display: inline-block; width: 0.4rem; height: 0.4rem; margin-right: 3px;
                                 border-radius: 9999px; background: currentColor; vertical-align: middle; }
        .number { width: 2rem; height: 2rem; border-radius: 9999px; display: inline-flex;
                  align-items: center; justify-content: center; }
        .today .number { background: #e5484d; color: #fff; font-weight: 700; }
        .selected:not(.today) .number { background: color-mix(in srgb, var(--p-text-color) 12%, transparent); font-weight: 700; }
    `],
})
export class TrainingsCalendarComponent implements OnChanges, DoCheck {
    @Input() trainings: Training[] | null | undefined = [];
    @Input() selectedDay: Date = new Date();
    @Output() selectedDayChange = new EventEmitter<Date>();

    year = new Date().getFullYear();
    month = new Date().getMonth();
    // Computed only when the month, the trainings or the language change: the
    // template must get the same arrays on every change detection, new ones
    // would rebuild the whole grid each time.
    weeks: (Date | null)[][] = [];
    weekdays: string[] = [];
    title = "";
    private locale = "";
    private byDay = new Map<string, Training[]>();

    constructor(private translationService: TranslationService) {
        this.refreshMonth();
    }

    ngOnChanges(): void {
        this.byDay.clear();
        for (const training of [...(this.trainings ?? [])].sort((a, b) => a.date.localeCompare(b.date))) {
            const key = dayKey(new Date(training.date));
            this.byDay.set(key, [...(this.byDay.get(key) ?? []), training]);
        }
        this.refreshMonth();
    }

    ngDoCheck(): void {
        if (this.translationService.locale() !== this.locale) {
            this.refreshMonth();
        }
    }

    private refreshMonth(): void {
        this.locale = this.translationService.locale();
        this.weeks = monthWeeks(this.year, this.month);
        this.weekdays = weekdayNames(this.locale);
        this.title = monthTitle(this.year, this.month, this.locale);
    }

    trainingsOf(day: Date): Training[] {
        return this.byDay.get(dayKey(day)) ?? NO_TRAININGS;
    }

    isToday(day: Date): boolean {
        return dayKey(day) === dayKey(new Date());
    }

    isSelected(day: Date): boolean {
        return dayKey(day) === dayKey(this.selectedDay);
    }

    isDone(training: Training): boolean {
        return training.isCompleted || !!training.startedAt;
    }

    isRunning(training: Training): boolean {
        return trainingState(training) === "inProgress";
    }

    // The date with every training and its state, for screen readers.
    dayLabel(day: Date): string {
        const date = new Intl.DateTimeFormat(this.translationService.locale(), { dateStyle: "full" }).format(day);
        const trainings = this.trainingsOf(day)
            .map((x) => `${x.name} (${this.translationService.t("trainings." + trainingState(x))})`);
        return [date, ...trainings].join(", ");
    }

    showMonth(offset: number): void {
        const date = new Date(this.year, this.month + offset, 1);
        this.year = date.getFullYear();
        this.month = date.getMonth();
        this.refreshMonth();
    }

    showToday(): void {
        const today = new Date();
        this.year = today.getFullYear();
        this.month = today.getMonth();
        this.refreshMonth();
        this.select(today);
    }

    select(day: Date): void {
        this.selectedDay = day;
        this.selectedDayChange.emit(day);
    }
}
