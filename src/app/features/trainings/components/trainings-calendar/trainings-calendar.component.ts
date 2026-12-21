import { Component, EventEmitter, Input, OnChanges, Output } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Button } from "primeng/button";
import { TranslatePipe } from "../../../../i18n/translate.pipe";
import { TranslationService } from "../../../../i18n/translation.service";
import { Training } from "../../models/training";
import { dayKey, monthTitle, monthWeeks, weekdayNames } from "./month-calendar";

// Month calendar of the trainings, Monday first, like the mobile apps:
// completed and started trainings in blue, planned ones in orange.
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
        .number { width: 2rem; height: 2rem; border-radius: 9999px; display: inline-flex;
                  align-items: center; justify-content: center; }
        .today .number { background: #e5484d; color: #fff; font-weight: 700; }
        .selected:not(.today) .number { background: color-mix(in srgb, var(--p-text-color) 12%, transparent); font-weight: 700; }
    `],
})
export class TrainingsCalendarComponent implements OnChanges {
    @Input() trainings: Training[] = [];
    @Input() selectedDay: Date = new Date();
    @Output() selectedDayChange = new EventEmitter<Date>();

    year = new Date().getFullYear();
    month = new Date().getMonth();
    private byDay = new Map<string, Training[]>();

    constructor(private translationService: TranslationService) {}

    ngOnChanges(): void {
        this.byDay.clear();
        for (const training of [...this.trainings].sort((a, b) => a.date.localeCompare(b.date))) {
            const key = dayKey(new Date(training.date));
            this.byDay.set(key, [...(this.byDay.get(key) ?? []), training]);
        }
    }

    get weeks(): (Date | null)[][] {
        return monthWeeks(this.year, this.month);
    }

    get title(): string {
        return monthTitle(this.year, this.month, this.translationService.locale());
    }

    get weekdays(): string[] {
        return weekdayNames(this.translationService.locale());
    }

    trainingsOf(day: Date): Training[] {
        return this.byDay.get(dayKey(day)) ?? [];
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

    dayLabel(day: Date): string {
        const date = new Intl.DateTimeFormat(this.translationService.locale(), { dateStyle: "full" }).format(day);
        return [date, ...this.trainingsOf(day).map((x) => x.name)].join(", ");
    }

    showMonth(offset: number): void {
        const date = new Date(this.year, this.month + offset, 1);
        this.year = date.getFullYear();
        this.month = date.getMonth();
    }

    showToday(): void {
        const today = new Date();
        this.year = today.getFullYear();
        this.month = today.getMonth();
        this.select(today);
    }

    select(day: Date): void {
        this.selectedDay = day;
        this.selectedDayChange.emit(day);
    }
}
