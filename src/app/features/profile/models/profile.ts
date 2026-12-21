export class Profile {
    userId!: string;
    username!: string;
    email!: string;
    roles!: string[];
    // Client, Coach, Administrator or null
    // when user has no personal data.
    profileType?: string | null;
    firstName?: string | null;
    lastName?: string | null;
    phone?: string | null;
    hasProfilePicture!: boolean;
    profilePictureUpdatedAt?: string | null;
    // A coach logged in to their own client profile: planned trainings, calendar and import.
    isCoachInClientProfile?: boolean;
}

export class UpdateProfileRequest {
    email!: string;
    firstName?: string | null;
    lastName?: string | null;
    phone?: string | null;
}
