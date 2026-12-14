import { DayOfWeek } from "../../../enums/day-of-week";
import { Coach } from '../../coaches/models/coach';

export class TimeSlot {
  id!: string;
  day!: DayOfWeek;
  name!: string;
  startTime!: Date;
  endTime!: Date;
  coach!: Coach;
  status!: boolean;
  isTaken!: boolean;
  appointmentId!: string;

  // English day name ("Monday"); the coach endpoint sends the day as a number, the admin endpoint as its name.
  get dayName(): string {
    const day = this.day as DayOfWeek | string;
    return typeof day === "string" ? day : DayOfWeek[day];
  }
}
