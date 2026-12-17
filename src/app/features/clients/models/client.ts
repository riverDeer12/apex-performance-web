import { User } from "../../users/models/user";
import { Coach } from "../../coaches/models/coach";

export class Client {
  id!: string;
  firstName!: string;
  lastName!: string;
  email!: string;
  phone!: string;
  credits!: number;
  plan!: string;
  createdAt!: Date;
  updatedAt!: Date;
  user!: User;
  coaches!: Coach[];
  isDeleted!: boolean;
  fullName!: string;
  // Profile picture link, null without a picture.
  pictureUrl?: string | null;
  lastCreditsIncrease!: Date;
  // Only from current-client: false until a coach is assigned (web registration).
  hasCoach?: boolean;
  // Only from current-client: package used up (individual trainings, no credits
  // and no approved training to come), everything but the profile is locked.
  isLocked?: boolean;

  get status(): string {
    return this.isDeleted ? "Inactive" : "Active";
  }
}
